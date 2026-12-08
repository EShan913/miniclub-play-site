---
title: 用 AI 建立 MiniClub Play：從內容規劃到 Cloudflare 上線
description: 以 MiniClub Play 為例，說明如何整理文章資料、建立 Astro 網站、連接 GitHub 與 Cloudflare Pages，並檢查上線後的內容。
pubDate: 2026-12-05
updatedDate: 2026-12-08
topic: tools
level: 入門
cover: /images/ai/build-website/cover.jpg
coverAlt: 插畫：創作者與 AI 助理一起整理網站的影片、文章和商品卡片
---

MiniClub Play 收錄影片、商品介紹與 AI 教學。這類網站要持續更新，除了首頁好看，更需要清楚的內容分類、可重複使用的文章版型，以及每次修改後的檢查流程。以下以本站的做法為例，整理一套可以自行調整的建站方法。

<figure>
  <img src="/images/ai/build-website/workflow.svg" alt="從規劃、製作內容到發布與維護的流程示意" width="720" height="740" loading="lazy" />
  <figcaption>先規劃資料與頁面，再製作、發布、檢查；圖中是流程示意，實際工具可依需求調整。</figcaption>
</figure>

## 先決定網站要解決什麼問題

我們希望讀者能從短片找到相關商品文章，也能在文章裡分辨「影片拍到的內容」、「賣場標示的規格」與「尚未查證的資訊」。因此，網站至少需要三種內容：影片頁、商品文章與教學文章；每種內容有自己的欄位和版型。

開始前可先寫一頁簡短需求：

| 要決定的事 | MiniClub Play 的做法 | 建議先確認 |
|---|---|---|
| 讀者要做什麼 | 看短片、讀文章、前往賣場 | 哪一件事最重要 |
| 內容從哪裡來 | YouTube 影片、實際照片、可核對的商品資料 | 每則資訊的來源與日期 |
| 如何分類 | 只顯示已有內容的分類 | 暫無文章的分類先不公開 |
| 收益方式 | 部分商品連結為分潤連結 | 清楚揭露且不影響判斷 |
| 更新方式 | 修改文章檔，提交到 GitHub | 誰負責校對與發布 |

<figure>
  <img src="/images/ai/build-website/home-desktop.jpg" alt="MiniClub Play 首頁電腦版畫面" width="1280" height="800" loading="lazy" />
  <figcaption>首頁畫面示例。網站持續更新，實際內容和截圖可能不同。</figcaption>
</figure>

## 把內容與版型分開

本站以 Astro 製作內容網站。商品、影片和 AI 文章各有 Markdown 檔；頁面版型統一處理標題、摘要、影片、圖片與相關連結。新增一篇文章時，先補內容與資料欄位，不必複製整頁 HTML。

<figure>
  <img src="/images/ai/build-website/content-template.svg" alt="文章資料結合共用版型生成頁面的示意圖" width="720" height="400" loading="lazy" />
  <figcaption>文章資料與顯示版型分開，方便維持相同的閱讀結構。</figcaption>
</figure>

每篇商品文章至少要準備：明確商品名稱、對應影片、可確認的規格、來源、購買前注意、原本的分潤連結。若同篇介紹兩款商品，規格必須分開；容量、輸出和認證等數字沒有查到就不要補猜。文章有分潤連結時，也要在讀者看到商品資訊前說明。

Astro 的 [內容集合文件](https://docs.astro.build/en/guides/content-collections/) 說明如何管理這類內容。若要更換工具，重點仍是讓資料結構和頁面呈現能分開維護。

## 讓 AI 協助，人工負責核對

AI 適合整理需求、提出版面草稿、修改程式、檢查文字是否重複，並列出尚未核實的規格。給它指令時，最好同時交代範圍與驗收方式。例如：

> 只修改 MiniClub Play 的這篇商品文章。保留原影片與分潤網址，將兩個賣場的規格分段呈現。數字須標明來源；沒有資料的項目請列為待確認。完成後檢查手機版、連結與正式網址。

AI 產出的句子仍要由人確認。有賣場連結，不代表每個款式的規格相同；有短片，也不等於能宣稱長期使用心得。照片要有來源，截圖可能隨網站更新而過時。

<figure class="narrow">
  <img src="/images/ai/build-website/home-mobile.jpg" alt="MiniClub Play 手機版首頁示例" width="563" height="1218" loading="lazy" />
  <figcaption>手機版畫面示例；檢查時還要實際點開選單、文章與外部連結。</figcaption>
</figure>

## 從預覽到正式上線

本站的原始碼放在 GitHub，正式網站由 Cloudflare Pages 發布。連接 GitHub 倉庫並設定建置後，提交到指定分支會觸發新的部署；建置成功，仍要打開正式網址確認。Cloudflare 的 [Git 整合說明](https://developers.cloudflare.com/pages/configuration/git-integration/) 列出相關設定與部署方式。

<figure>
  <img src="/images/ai/build-website/deploy-flow.svg" alt="提交 GitHub 後由 Cloudflare 建置並發布網站的流程示意" width="720" height="480" loading="lazy" />
  <figcaption>提交程式只是開始；建置結果與正式頁面都要看過。</figcaption>
</figure>

一次內容更新，至少做四項檢查：

1. **建置**：確認 Markdown 欄位、圖片路徑與頁面沒有錯誤。
2. **內容**：首頁卡片、文章標題、規格與來源是否一致。
3. **手機**：畫面有無橫向溢出，文字、按鈕與圖片是否容易閱讀。
4. **連結**：YouTube 影片、文章互連、賣場連結與分潤揭露是否正確。

若使用 AI 操作 GitHub 或 Cloudflare，登入與授權畫面應由帳號持有人自己確認；提交後也要核對實際上線的版本。

<figure>
  <img src="/images/ai/build-website/pick-summary.jpg" alt="商品文章的影片、摘要與分潤揭露示例" width="1280" height="960" loading="lazy" />
  <figcaption>文章畫面示例。頁面應清楚區分內容來源，讓讀者知道哪些仍需自行查證。</figcaption>
</figure>

## 日後如何維護

新增內容時，先收集資料與來源，再撰寫文章、檢查預覽、提交、看部署結果，最後回讀正式頁。修改舊文章時，最好記錄更新日期，特別是規格、價格與供貨資訊；這些內容會變動，不宜把舊截圖當作永久有效的證據。

網站工具能減少重複排版的工作；內容的可信度則來自具體來源、清楚的限制與持續校正。
