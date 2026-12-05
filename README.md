# MiniClub Play 網站初版

靜態網站，適用 Cloudflare Pages 免費方案。首頁固定展示兩支使用者提供的 YouTube Shorts；影片各有獨立網址。右下角可切換 A「清新雜誌」及 B「夜色影展」視覺方向。

## 本機預覽

在本資料夾執行 `python3 -m http.server 8787`，再開啟 `http://localhost:8787/`。網站不需安裝套件或建置。

## Cloudflare Pages 部署

建立**獨立**的 GitHub repository，將本資料夾內容放在 repository 根目錄。Cloudflare Pages 連結該 repository，選擇「None」作為 framework preset，留空 build command，output directory 設為 `.`。這是一個新網站，不要覆蓋現有資安題庫的專案。

目前的首頁和影片頁是版型展示。正式公開前應核對影片可嵌入、影片標題、商品身分與使用心得，並填入自己的實拍照片及已確認的蝦皮分潤連結。分潤連結附近要顯示揭露文字，連結加入 `rel="sponsored noopener noreferrer"`。不要把未實測商品寫成親自開箱。

## 後續內容欄位

每篇開箱文章建議備齊：影片網址、商品名稱、實拍照片、取得方式、使用期間、適合對象、優點、缺點、是否含分潤、連結最後核對日期。即使影片失效，網站文章仍可提供有用資訊。

## 目前限制

此執行環境無法讀取兩支 YouTube Shorts 的內容，因此頁面暫用「精選影片 01／02」，不虛構影片名稱、畫面與商品。影片播放器採 YouTube 隱私強化嵌入，點擊後才載入。
