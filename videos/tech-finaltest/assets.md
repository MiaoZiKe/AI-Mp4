# tech-finaltest 素材來源
- 3D：全部程式建模（gen-model.mjs），示意，非特定廠牌／型號；不畫真人。
- 台灣地圖輪廓：Natural Earth 1:50m（公有領域），沿用 videos/tech-mask2/map.json。
- 國旗：src/components/three/Brand.tsx 程式繪製（官方比例與色碼）。
- 公司 LOGO（京元電子、欣銓、矽格）：官網 kyec.com.tw、ardentec.com、sigurd.com.tw 在本雲端環境被網路設定擋下；Wikimedia Commons API 在本環境回 429（限流）查不到 → 依規則改用白底深色文字名牌（不仿商標），make-brand-tex.mjs text: 產生。要換官方 LOGO 需頻道負責人放原檔並在 Brand.tsx 登記。
