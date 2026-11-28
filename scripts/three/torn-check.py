#!/usr/bin/env python3
"""撕裂幀檢查（11-29，Andy 抓到 M6 材料分析第 1024/1028/1050/1057 幀上下兩張畫面疊在一起）。

逐幀（不抽格）檢查：每幀縮成 270×480 灰階，取頁首 LOGO 列（rows 8:26、cols 10:120）當樣板，
在同一幀 y=60..430 找 NCC>門檻 的重複 → 頁首出現兩次＝撕裂幀（HUD 疊層 y≈512 那列 tile 被畫成頂端那列的內容）。
根因與修法：docs/channels/tech-andy-fixes.md 第 45 條（scripts/lib.mjs 的 DISABLE_FROM_SURFACE）。

用法：python3 scripts/three/torn-check.py <影片.mp4> [--thr 0.8] [--json 輸出.json] [--offset 起始幀]
結果：印出撕裂幀數與幀號；>0 幀時 exit 1；讀不了影片（沒 ffmpeg、0 幀）exit 2（一樣算失敗）。
"""
import argparse, json, os, shutil, subprocess, sys
import numpy as np

W, H = 270, 480
R0, R1, C0, C1 = 8, 26, 10, 120
Y0, Y1 = 60, 430


def ffmpeg():
    """系統 ffmpeg；沒有（雲端渲染 runner）就用 Remotion 內建那支（node_modules/@remotion/compositor-linux-x64-gnu）。"""
    if shutil.which("ffmpeg"):
        return "ffmpeg", None
    root = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
    for d in ("compositor-linux-x64-gnu", "compositor-linux-x64-musl"):
        b = os.path.join(root, "node_modules", "@remotion", d, "ffmpeg")
        if os.path.exists(b):
            return b, dict(os.environ, LD_LIBRARY_PATH=os.path.dirname(b) + ":" + os.environ.get("LD_LIBRARY_PATH", ""))
    print("✖ 找不到 ffmpeg（系統或 Remotion 內建）", file=sys.stderr)
    sys.exit(2)


def frames(path):
    exe, env = ffmpeg()
    cmd = [exe, "-v", "error", "-i", path, "-vf", f"scale={W}:{H}:flags=area,format=gray",
           "-f", "image2pipe", "-c:v", "rawvideo", "-pix_fmt", "gray", "-"]  # image2pipe＋rawvideo：Remotion 內建 ffmpeg 沒有 rawvideo muxer
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE, env=env)
    n = W * H
    while True:
        b = p.stdout.read(n)
        if len(b) < n:
            break
        yield np.frombuffer(b, np.uint8).reshape(H, W).astype(np.float32)
    p.wait()
    if p.returncode:
        print(f"✖ ffmpeg 讀不了 {path}", file=sys.stderr)
        sys.exit(2)


def best_ncc(img):
    t = img[R0:R1, C0:C1]
    t = t - t.mean()
    tn = np.sqrt((t * t).sum())
    if tn < 1e-3:  # 頁首空白（例如片頭黑幕），無從比對
        return 0.0, -1
    h = R1 - R0
    best, by = -1.0, -1
    for y in range(Y0, Y1 - h + 1):
        p = img[y:y + h, C0:C1]
        p = p - p.mean()
        pn = np.sqrt((p * p).sum())
        if pn < 1e-3:
            continue
        v = float((p * t).sum() / (pn * tn))
        if v > best:
            best, by = v, y
    return best, by


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--thr", type=float, default=0.8)
    ap.add_argument("--json")
    ap.add_argument("--offset", type=int, default=0, help="分段影片的起始幀（印出的幀號＝整片幀號）")
    a = ap.parse_args()
    torn, n = [], 0
    for i, f in enumerate(frames(a.video)):
        n += 1
        v, y = best_ncc(f)
        if v > a.thr:
            torn.append({"frame": i + a.offset, "sec": round((i + a.offset) / 30, 2), "ncc": round(v, 3), "y480": y})
    print(f"撕裂幀檢查：{a.video}｜逐幀 {n} 幀｜撕裂幀 {len(torn)} 幀")
    for t in torn:
        print(f"  ✘ 第 {t['frame']} 幀（{t['sec']} 秒）頁首在 y≈{t['y480'] * 1920 // H}px 重複，NCC {t['ncc']}")
    if a.json:
        json.dump({"video": a.video, "frames": n, "torn": len(torn), "list": torn}, open(a.json, "w"), ensure_ascii=False, indent=1)
    sys.exit(1 if torn else 2 if n == 0 else 0)


if __name__ == "__main__":
    main()
