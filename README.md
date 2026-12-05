# MiniClub Play 網站

生活好物開箱 × YouTube 影片 × AI 知識。使用 [Astro](https://astro.build) 製作的靜態網站，部署在 Cloudflare Pages。

## 新增內容：只要新增一個 `.md` 檔

| 想新增 | 放在這個資料夾 | 網址會是 |
|---|---|---|
| 好物開箱文 | `src/content/picks/` | `/picks/檔名/` |
| YouTube 影片 | `src/content/videos/` | `/videos/檔名/` |
| AI 知識文章 | `src/content/ai/` | `/ai/檔名/` |

檔名請用英文小寫加連字號，例如 `cordless-vacuum.md`。最簡單的做法是**複製一篇現有的檔案改內容**。

### 開箱文欄位（`src/content/picks/*.md`）

```yaml
---
title: 文章標題
description: 一兩句摘要（會出現在卡片與 Google 搜尋結果）
pubDate: 2026-12-05
category: tech-gear        # 分類代碼，見下方「分類」
tags: [行動電源, 出門必備]
featured: true             # 要放首頁大圖就設 true（只留一篇）
product:
  name: 商品名稱
  brand: 品牌
  price: 約 NT$1,290
youtubeId: DQEz_s87oGs     # YouTube 網址最後那 11 碼
cover: /images/xxx.jpg     # 可省略；省略會用 YouTube 縮圖
verdict: 一句話總結
bestFor: [適合的人 1, 適合的人 2]
highlights: [特色 1, 特色 2]
cautions: [要注意 1]
affiliate:                 # 沒有分潤連結就整段刪掉，按鈕會顯示「購買連結整理中」
  label: 前往蝦皮查看
  url: https://s.shopee.tw/xxxxx
  checkedDate: 2026-12-05
draft: false               # 設 true 就不會出現在網站上
---

這裡開始寫內文，可以用 ## 小標題、- 清單、> 引言。
```

有填 `affiliate` 的文章，開頭會**自動**出現分潤揭露說明，購買按鈕也會自動加上 `rel="sponsored"`。

### 影片欄位（`src/content/videos/*.md`）

```yaml
---
title: 影片標題
description: 一句話介紹
youtubeId: cHkVvd152_4
pubDate: 2026-12-04
format: short              # short = Shorts 直式；long = 一般橫式影片
relatedPick: toy-crane     # 對應的開箱文檔名（不用 .md），會自動互相連結
---
```

### AI 文章欄位（`src/content/ai/*.md`）

```yaml
---
title: 文章標題
description: 摘要
pubDate: 2026-12-05
topic: daily-use           # basics / daily-use / tools
level: 入門                # 入門 或 進階
---
```

### 圖片

把照片放進 `public/images/`，在文章裡用 `![說明文字](/images/檔名.jpg)`，或在 `cover:` 填 `/images/檔名.jpg`。

## 分類

好物分類與 AI 主題都在 `src/data/site.ts`。新增分類只要加一行，分類頁和選單會自動產生。

## 本機預覽

需要 Node.js。第一次先執行 `npm install`，之後：

- `npm run dev`：開發預覽，打開 http://localhost:4321
- `npm run build`：產生正式網站到 `dist/`

## Cloudflare Pages 設定

| 項目 | 值 |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |

正式網域確定後，記得修改 `astro.config.mjs` 裡的 `site`。

## 內容原則

- 沒有實際用過的商品，不寫成開箱心得。
- 有分潤連結就填 `affiliate`，讓揭露說明自動出現。
- 價格、規格、認證以官方資料為準，並寫上連結確認日期。
