# tech-system-refdesign 研究（2026/12/04 查證）

念稿出處照 tw-rotation `social/tc/queue/20270117_system_refdesign/script.md` 出處欄；本檔補 s5（念稿幕 5）兩家說法的查證。只用 WebSearch 摘要（本環境連不到 servers.asus.com、www.gigabyte.com 原頁），每家兩個來源。

| 幕 | 說法 | 來源一（公司自己） | 來源二 | 結論 |
|---|---|---|---|---|
| s1–s2 | 輝達先畫好參考藍圖（MGX 伺服器規格），讓系統廠選用 | 輝達 2023-05-29 Computex 新聞稿（script.md 出處） | 輝達 MGX 產品頁 | 照念稿 |
| s6–s7 | 先選 GPU、DPU、CPU；可組出 100 多種組合（輝達說法） | 輝達 2023-05-29 新聞稿 | 輝達 MGX 產品頁、StorageReview 報導 | 照念稿；畫面標「輝達說法」 |
| s8–s9 | HGX：單一主板 8 顆 GPU、NVLink；伺服器廠做外圍 | 輝達 HGX 產品頁 | Network World | 照念稿 |
| s11 華碩 | 華碩有用八顆繪圖晶片主板（HGX）做的伺服器 | 華碩伺服器官網 ESC NB8-E11 產品頁：Blackwell HGX B200 8-GPU、NVLink（NVSwitch）、10U、雙 Intel Xeon <https://servers.asus.com/products/servers/gpu-servers/ESC-NB8-E11> | 華碩新聞稿（AI POD 發表）列 ESC NB8-E11「equipped with the NVIDIA Blackwell HGX B200 8-GPU」<https://press.asus.com/news/press-releases/asus-unveils-the-latest-asus-ai-pod-featuring-nvidia-gb-300-nvl-72/>；產品型錄 PDF（2025-05-29）<https://dlcdnets.asus.com/pub/ASUS/server/ESC%20NB8-E11/DataSheet/DataSheet_ESC_NB8-E11_20250529.pdf> | **成立** |
| s11 技嘉 | 技嘉有用八顆繪圖晶片主板（HGX）做的伺服器 | 技嘉（子公司 Giga Computing）新聞稿 2025-09：「Giga Computing Launches NVIDIA HGX B300-Powered Flagship Server」G894-SD3-AAX7，8U、8 顆 Blackwell Ultra、NVLink＋NVLink Switch <https://www.gigabyte.com/Press/News/2317> | 技嘉產品頁 G894-SD3-AAX7 <https://www.gigabyte.com/Enterprise/GPU-Server/G894-SD3-AAX7>；TechPowerUp 轉載 <https://www.techpowerup.com/341092/giga-computing-launches-nvidia-hgx-b300-powered-flagship-server> | **成立**（Giga Computing 為技嘉集團子公司，念稿寫「技嘉」維持） |

- 3D 示意外觀依兩家產品頁的公開規格比例：左台 10U（對應華碩 ESC NB8-E11 的機箱高度級距）、右台 8U（對應技嘉 G894-SD3-AAX7）；前面板風扇格＋8 個硬碟抽取盒、背面多顆電源供應器。機身不印品牌字樣與型號（12-04 新②）。
- 不寫：MGX 80% 預整合、12 個月縮 90 天、開發成本降四分之三、市占、出貨比重、緯穎（script.md「不寫的」）。
