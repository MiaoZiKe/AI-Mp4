#!/usr/bin/env python3
"""s1 收緊（12-11 主控：s1 必須 ≤3.0 秒、不重錄）：在 tts-take --resplit 之後、align 之前跑。
1. 01-s1.wav「走完，」後的停頓（約 1.14–1.36 秒）剪掉中間 0.10 秒，剩約 0.12 秒；剪接處 10ms 交叉淡化，不動字音。
2. 只對 s1 再加 atempo 1.0727（整篇 1.10 × 1.0727 ≈ 1.18，#134 上限）；atempo 只變速、不移調；頭尾各 10ms 淡入淡出（s1／s2 接縫不爆音）。
3. 把 tts-manifest.json 的 s1 sec、headSec、tailSec 改成新檔量到的值（align 以 manifest 為準）。
用法：.venv/bin/python videos/tech-type-mobile/s1-tighten.py   （跑過一次就不要再跑：會再剪一次；重跑前先重新 resplit）"""
import json, subprocess, wave, numpy as np
A = "public/audio/tech-type-mobile/01-s1.wav"; MF = "videos/tech-type-mobile/tts-manifest.json"; TMP = "out/s1-cut.wav"
CUT = (1.19, 1.29); K = 1.0727
w = wave.open(A); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float); w.close()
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
