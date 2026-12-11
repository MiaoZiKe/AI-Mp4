#!/usr/bin/env python3
"""s1 收緊（12-11 主控：s1 必須 ≤3.0 秒、不重錄）：在 tts-take --resplit 之後、align 之前跑。
1. 01-s1.wav「走完，」後的停頓（自動找 0.7–1.8 秒間最長的靜音）剪到剩約 0.12 秒；剪接處 10ms 交叉淡化，不動字音。
2. 只對 s1 再加 atempo K＝S1_TOTAL／ATEMPO（12-11 主控：整篇與 s1 合計都 ≤1.12；環境變數 ATEMPO、S1_TOTAL）；atempo 只變速、不移調；頭尾各 10ms 淡入淡出（s1／s2 接縫不爆音）。
3. 把 tts-manifest.json 的 s1 sec、headSec、tailSec 改成新檔量到的值（align 以 manifest 為準）。
用法：.venv/bin/python videos/tech-type-mobile/s1-tighten.py   （跑過一次就不要再跑：會再剪一次；重跑前先重新 resplit）"""
import json, subprocess, wave, numpy as np
A = "public/audio/tech-type-mobile/01-s1.wav"; MF = "videos/tech-type-mobile/tts-manifest.json"; TMP = "out/s1-cut.wav"
import os
AT = float(os.environ.get("ATEMPO", "1.10")); S1_TOTAL = float(os.environ.get("S1_TOTAL", "1.12"))   # 12-11 主控：整篇與 s1 合計都 ≤1.12
K = round(S1_TOTAL / AT, 4)
w = wave.open(A); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float); w.close()
# 自動找「走完，」後的停頓：0.7–1.8 秒之間最長的一段（能量 <−35 dB、≥0.08 秒），剪掉中間只留 0.12 秒
_h = int(sr * 0.01); _e = np.array([20 * np.log10(np.sqrt(np.mean(x[i:i + _h] ** 2)) + 1e-9) for i in range(0, len(x) - _h, _h)]); _e -= _e.max()
_seg, _c = [], None
for _i, _v in enumerate(_e):
    if _v < -35: _c = _i if _c is None else _c
    else:
        if _c is not None and _i - _c >= 8 and 0.7 <= _c / 100 <= 1.8: _seg.append((_c / 100, _i / 100))
        _c = None
_g = max(_seg, key=lambda z: z[1] - z[0]); _mid = (_g[0] + _g[1]) / 2; _cutlen = max(0.0, (_g[1] - _g[0]) - 0.12)
CUT = (round(_mid - _cutlen / 2, 3), round(_mid + _cutlen / 2, 3))
print(f"停頓 {_g[0]:.2f}–{_g[1]:.2f} 秒 → 剪 {CUT[0]}–{CUT[1]}；s1 另加 atempo {K}（整篇 {AT}，合計 {S1_TOTAL}）")
a, b = int(CUT[0] * sr), int(CUT[1] * sr); xf = int(0.01 * sr); r = np.linspace(0, 1, xf)
y = np.concatenate([x[:a - xf], x[a - xf:a] * (1 - r) + x[b - xf:b] * r, x[b:]])
o = wave.open(TMP, "wb"); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(np.clip(y, -32768, 32767).astype(np.int16).tobytes()); o.close()
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", TMP, "-filter:a", f"atempo={K},afade=t=in:d=0.01,areverse,afade=t=in:d=0.01,areverse", "-ac", "1", "-ar", str(sr), "-c:a", "pcm_s16le", A], check=True)
w = wave.open(A); z = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float); w.close()
hop = int(sr * 0.01); e = np.array([20 * np.log10(np.sqrt(np.mean(z[i:i + hop] ** 2)) + 1e-9) for i in range(0, len(z) - hop, hop)]); e -= e.max()
idx = np.where(e > -35)[0]; head, tail, sec = idx[0] / 100, (idx[-1] + 1) / 100, len(z) / sr
m = json.load(open(MF)); s = m["scenes"][0]; assert s["id"] == "s1"
s.update(sec=round(sec, 3), headSec=round(head, 3), tailSec=round(tail, 3), hash=s["hash"].split("-s1t")[0] + "-s1t", s1Tighten={"cut": CUT, "atempo": K})
json.dump(m, open(MF, "w"), ensure_ascii=False, indent=1)
print(f"s1：{len(x) / sr:.2f} → {sec:.2f} 秒；人聲 {head:.2f}–{tail:.2f}")
