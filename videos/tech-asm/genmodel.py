"""tech-asm 3D 貼圖產生器（Actions tech-checks／render-chunks 在素材分支沒有 tex 時會跑本檔）：
ASM 銘板 sign-asm.png（public/logos/asm.svg Commons 原檔置中，不改色）＋荷蘭國旗 flag-NL.png（Brand.tsx FLAGS 程式繪製，官方 2:3、#AE1C28／白／#21468B）。
輸出 public/tex/brand/（不進 git）。model.json 已提交，本檔不重產模型。"""
import os, subprocess
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
subprocess.run(["node", "scripts/three/make-brand-tex.mjs", "tech-asm", "logo:asm", "flag:NL"], cwd=ROOT, check=True)
