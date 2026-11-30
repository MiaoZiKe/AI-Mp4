# tech-downstream 素材
- 3D：全部程式建模，示意，非特定廠牌／型號。切割機、晶片／載板／主機板三層、打線近景、測試區、通路倉庫、晶片焊到主機板是從 tech-dicing、tech-abfsub、tech-wirebond、tech-tester、tech-icdist 的 gen-model.mjs 產出的 model.json 依 x 範圍搬過來（gen-model.mjs 開頭表格）；公司名牌台自建。不畫人物。
- 公司 LOGO（日月光投控、力成、欣興、南電、景碩、京元電子、大聯大、文曄）：官網在此環境不在白名單；Wikimedia Commons 2026/11/30 查詢只有欣興（File:Unimicron Technology logo.svg），但 API 限流抓不到原檔 → 依規則全部用白底深色文字名牌（不仿商標），與 tech-abfsub、tech-icdist 一致。待補：欣興 Commons 原檔。
- 國旗：中華民國國旗，Brand.tsx FLAGS 程式繪製（2D）、make-brand-tex.mjs 轉貼圖（3D），100% 不透明。
