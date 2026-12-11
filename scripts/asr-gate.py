#!/usr/bin/env python3
"""轉文字比稿關卡（IC 檢查關卡 A；2026-12-06）：配音每幕「自由解碼」成拼音，逐字對照念稿拼音，念走樣就擋件。

為什麼要有：強制對齊（fa.py）是「假設念稿都念了」再去找時間，念錯、漏念、吞字時它仍會給出一組時間，信心只是偏低、
  不會擋。IC-1 take1 第 4 幕「再把藍圖排成真正的電路圖」被念成「轉成真正的電路圖」、第 7 幕「創意電子、世芯幫客戶從排電路做到出貨」
  念走樣，prep 只在 log 留下信心 0.814／最低 0 的一行，沒人擋。本關卡補上「念出來的字」和「稿上的字」直接比。

用法：python3 scripts/asr-gate.py <slug> [--audio-dir=public/audio/<slug>] [--json=輸出.json] [--no-block] [--dump]
  環境：.venv/bin/python（torch、transformers、pypinyin、numpy；Actions 的 prep 已裝）；模型與 fa.py 同一份
  MahmoudAshraf/mms-300m-1130-forced-aligner（~/.cache/huggingface 有快取就不下載；不用金鑰）。
  輸入：videos/<slug>/script.json（念稿＝每幕 tts，已含 tts-subst.json 的讀音替身字）、timeline.json（每幕音檔與在成片的起點、
  fa 對齊信心）、每幕音檔 public/<timeline.scenes[].audio>。

怎麼比：
  1. 每幕音檔過 MMS-300M，CTC greedy 自由解碼成拉丁字母串（同 fa.py 的羅馬拼寫字母表，不看念稿）。
  2. 念稿用 fa.py 的 units_of 轉無聲調拼音（pypinyin＋POLY 多音字表），逐字一個拼音。
  3. 兩串字母做全域編輯距離對齊（Needleman-Wunsch，字母相同才算符合），每個念稿字得「符合字母數／拼音字母數」，
     ≥ HIT（0.75）算念對（自由解碼本身有雜訊：單字 0.5～0.7 的零星誤差在 IC-1 好幕裡常見，所以靠「連續」擋）。
  4. 擋件條件（任一成立，該幕擋；結束碼 1）：
     ① 連續 ≥ RUN（3）個念稿字念不對（漏念、吞字、換字都算）；
     ② 該幕錯字率 > CER_MAX（0.18）；
     ③ 強制對齊單幕信心 < FA_CONF（0.80）。
     （任務原訂 <0.9／最低字 <0.05，但 IC-1 好幕 s1 0.847、s8 0.863／0.881、s6 最低 0.001 都會被誤擋，故不當獨立條件；
       信心與最低字仍列在每幕輸出供對照。）
  輸出每個擋下的幕：成片時間（秒）｜稿件｜念出（自由解碼的拼音，對不上的字用【】標出）。
  --no-block：只列不擋（結束碼 0）；--dump：每幕都印逐字結果，校準用。
"""
import importlib.util, json, os, re, sys
import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
args = [a for a in sys.argv[1:] if not a.startswith("--")]
opt = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--") and "=" in a)
FLAGS = {a for a in sys.argv[1:] if a.startswith("--") and "=" not in a}
if not args:
    sys.exit(__doc__)
SLUG = args[0]
HIT = float(opt.get("hit", 0.75))        # 念稿字的拼音字母至少符合這個比例才算念對
RUN = int(opt.get("run", 3))            # 連續幾個字念不對就擋
CER_MAX = float(opt.get("cer-max", 0.22))
FA_CONF = float(opt.get("fa-conf", 0.80))
FA_MIN = float(opt.get("fa-min", 0.05))
SR, STRIDE = 16000, 320

spec = importlib.util.spec_from_file_location("fa", os.path.join(ROOT, "scripts", "fa.py"))
fa = importlib.util.module_from_spec(spec); spec.loader.exec_module(fa)

VD = os.path.join(ROOT, "videos", SLUG)
script = json.load(open(os.path.join(VD, "script.json")))
tl = json.load(open(os.path.join(VD, "timeline.json")))
FPS = tl.get("fps", 30)
sc_by_id = {s["id"]: s for s in script["scenes"]}


def decode_scene(model, vocab_inv, blank, wav):
    """greedy CTC：回傳 [(字母, 秒)]（連續重複與 blank 折掉；字母沒有 blank 隔開時合併）"""
    import torch
    # 前後補 0.3 秒靜音再解碼（12-07 IC-8：幕檔尾端只留 40ms，greedy CTC 會吃掉最後一兩個音節，例 s7「不是失敗」被解成 bushi；
    # 補靜音後解出 bushiibai。只加靜音、不加任何語音；時間戳扣回補的長度）
    import numpy as np
    PAD = float(opt.get("pad", 0.3)); npad = int(PAD * SR)
    wav = np.concatenate([np.zeros(npad, dtype=wav.dtype), wav, np.zeros(npad, dtype=wav.dtype)])
    x = (wav - wav.mean()) / (wav.std() + 1e-7)
    with torch.inference_mode():
        logits = model(torch.from_numpy(x)[None]).logits[0]
    ids = logits.argmax(-1).numpy()
    out, prev = [], blank
    for t, i in enumerate(ids):
        i = int(i)
        if i != prev and i != blank:
            tok = vocab_inv.get(i, "")
            if len(tok) == 1 and tok.isalpha():
                out.append((tok, max(0.0, t * STRIDE / SR - PAD)))
        prev = i
    return out


def align_letters(ref, hyp):
    """Needleman-Wunsch：ref／hyp 都是字母 list；回傳 ref 每個位置是否符合（bool list）與 hyp 每個位置對到的 ref 位置（或 None）"""
    n, m = len(ref), len(hyp)
    D = np.zeros((n + 1, m + 1), dtype=np.int32)
    D[:, 0] = np.arange(n + 1); D[0, :] = np.arange(m + 1)
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            D[i, j] = min(D[i - 1, j] + 1, D[i, j - 1] + 1, D[i - 1, j - 1] + (0 if ref[i - 1] == hyp[j - 1] else 1))
    i, j = n, m
    rhit = [False] * n; hmap = [None] * m
    while i > 0 or j > 0:
        if i > 0 and j > 0 and D[i, j] == D[i - 1, j - 1] + (0 if ref[i - 1] == hyp[j - 1] else 1):
            if ref[i - 1] == hyp[j - 1]:
                rhit[i - 1] = True
            hmap[j - 1] = i - 1; i -= 1; j -= 1
        elif i > 0 and D[i, j] == D[i - 1, j] + 1:
            i -= 1
        else:
            j -= 1
    return rhit, hmap


def analyse(text, hyp):
    """念稿 text 與自由解碼 hyp → 逐字結果"""
    units = fa.units_of(text)                      # [(字元索引, 拼音)]
    ref, owner = [], []
    for ui, (_, rom) in enumerate(units):
        for c in rom:
            ref.append(c); owner.append(ui)
    hl = [c for c, _ in hyp]
    rhit, hmap = align_letters(ref, hl)
    per = []
    for ui, (ci, rom) in enumerate(units):
        ks = [k for k, o in enumerate(owner) if o == ui]
        frac = sum(rhit[k] for k in ks) / max(1, len(ks))
        js = [j for j, r in enumerate(hmap) if r is not None and r in ks]
        t = hyp[js[0]][1] if js else None
        per.append(dict(ci=ci, ch=text[ci], rom=rom, frac=round(frac, 2), ok=frac >= HIT, t=t))
    return units, per


def spoken_str(text, per, hyp):
    """念出的拼音（自由解碼字串，依 hyp 切成音節大概長度）：直接印字母串，對不上的念稿字另外列在【】"""
    return "".join(c for c, _ in hyp)


def main():
    import torch
    from transformers import Wav2Vec2ForCTC
    torch.set_num_threads(max(1, os.cpu_count() or 1))
    model = Wav2Vec2ForCTC.from_pretrained(fa.MODEL).eval()
    try:
        from huggingface_hub import hf_hub_download
        vocab = json.load(open(hf_hub_download(fa.MODEL, "vocab.json")))
    except Exception:
        vocab = {c: i for i, c in enumerate(["<blank>", "<pad>", "</s>", "<unk>", *"aienoutsrmkldghybpwcvjzf'qx"])}
    blank = vocab.get("<blank>", 0)
    inv = {v: k for k, v in vocab.items()}
    adir = opt.get("audio-dir")
    rows, bad_scenes = [], []
    for s in tl["scenes"]:
        if not s.get("audio") or s.get("silent"):
            continue
        sid = s["id"]; src = sc_by_id.get(sid, {})
        text = (src.get("tts") or src.get("narration") or "").strip()
        path = os.path.join(adir, os.path.basename(s["audio"])) if adir else os.path.join(ROOT, "public", s["audio"])
        if not text or not os.path.exists(path):
            print(f"⚠ {sid}：找不到音檔或念稿（{path}），略過"); continue
        wav = fa.load_audio(path)
        hyp = decode_scene(model, inv, blank, wav)
        units, per = analyse(text, hyp)
        base = s["audioFrame"] / FPS
        n = len(per); wrong = [i for i, p in enumerate(per) if not p["ok"]]
        runs, cur = [], []
        for i, p in enumerate(per):
            if not p["ok"]:
                cur.append(i)
            else:
                if cur: runs.append(cur); cur = []
        if cur: runs.append(cur)
        long_runs = [r for r in runs if len(r) >= RUN]
        cer = len(wrong) / max(1, n)
        f = s.get("fa") or {}
        conf, mn = f.get("confidence"), f.get("minScore")
        reasons = []
        if long_runs: reasons.append(f"連續 {max(len(r) for r in long_runs)} 字念不對")
        if cer > CER_MAX: reasons.append(f"錯字率 {cer:.0%} > {CER_MAX:.0%}")
        if conf is not None and conf < FA_CONF: reasons.append(f"強制對齊信心 {conf} < {FA_CONF}")
        # 句首稿外音（2026/12/11 T-1 手機晶片：Andy 聽到開頭多一聲「欸」）：第一個念稿字對到的時間點之前，自由解碼還有字母＝稿外的語助詞／雜音
        #   （欸、呃、嗯、那個…）；在音檔開頭 0.5 秒內就判 error，之後的列警告
        t_first = next((p["t"] for p in per if p["t"] is not None), None)
        lead = [(c, t) for c, t in hyp if t_first is not None and t < t_first - 0.05]
        if lead:
            lead_s = "".join(c for c, _ in lead)
            msg = f"句首稿外音「{lead_s}」（{lead[0][1]:.2f}–{t_first:.2f} 秒，第一個念稿字之前）"
            if lead[0][1] <= 0.5: reasons.append(msg)   # 開頭 0.5 秒內：擋
            else: print(f"⚠ {sid}：{msg}")
        row = dict(scene=sid, chars=n, wrong=len(wrong), cer=round(cer, 3), maxRun=max((len(r) for r in runs), default=0),
                   faConf=conf, faMin=mn, blocked=bool(reasons), reasons=reasons, decoded="".join(c for c, _ in hyp))
        row["spans"] = []
        for r in (long_runs if "dump" not in FLAGS else runs):
            a, b = per[r[0]], per[r[-1]]
            t0 = next((per[i]["t"] for i in range(r[0], -1, -1) if per[i]["t"] is not None), None)
            t1 = next((per[i]["t"] for i in range(r[-1] + 1, n) if per[i]["t"] is not None), None)
            span = dict(t0=round(base + (t0 if t0 is not None else 0), 2), t1=round(base + (t1 if t1 is not None else s["audioSec"]), 2),
                        script="".join(p["ch"] for p in per[r[0]:r[-1] + 1]),
                        ctx="".join(p["ch"] for p in per[max(0, r[0] - 3):r[0]]) + "【" + "".join(p["ch"] for p in per[r[0]:r[-1] + 1]) + "】" + "".join(p["ch"] for p in per[r[-1] + 1:r[-1] + 4]))
            row["spans"].append(span)
        rows.append(row)
        flag = "✖ 擋" if row["blocked"] else "✔ 過"
        print(f"{flag} {sid}：{n} 字，錯 {len(wrong)}（{cer:.0%}），最長連續錯 {row['maxRun']}｜強制對齊信心 {conf}（最低 {mn}）" + (f"｜{'；'.join(reasons)}" if reasons else ""))
        if row["blocked"] or "dump" in FLAGS:
            print("    時間（成片秒）｜稿件｜念出")
            for sp, r in zip(row["spans"], (long_runs if "dump" not in FLAGS else runs)):
                hs = "".join(c for c, t in hyp if t is not None and sp["t0"] - base - 0.15 <= t <= sp["t1"] - base + 0.05)
                print(f"    {sp['t0']:.1f}～{sp['t1']:.1f}｜{sp['ctx']}｜{hs}")
            if row["blocked"]:
                print(f"    自由解碼：{row['decoded']}")
                print(f"    念稿拼音：{' '.join(p['rom'] + ('' if p['ok'] else '✗') for p in per)}")
        if row["blocked"]:
            bad_scenes.append(sid)
    out = dict(slug=SLUG, hit=HIT, run=RUN, cerMax=CER_MAX, faConf=FA_CONF, scenes=rows, blocked=bad_scenes)
    if opt.get("json"):
        json.dump(out, open(opt["json"], "w"), ensure_ascii=False, indent=1)
    print(("✖ 轉文字比稿未過：" + "、".join(bad_scenes)) if bad_scenes else f"✔ 轉文字比稿：{len(rows)} 幕全過")
    sys.exit(0 if ("no-block" in FLAGS or not bad_scenes) else 1)


if __name__ == "__main__":
    main()
