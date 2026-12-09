---
title: 用 Colab 把一張圖變成 5 秒影片：Wan 2.2 圖生影片實作
description: 線上生影片的點數用完了？改用 Google Colab 的 L4 顯示卡跑開源模型 Wan 2.2，一段直式影片約 18 分鐘。這篇整理我們做 MV 時的完整流程、程式和踩過的坑。
pubDate: 2026-12-10
topic: tools
level: 進階
cover: /images/ai/colab-image-to-video/cover.jpg
coverAlt: 水彩插畫：創作者在筆電前，螢幕上手捧蓮花燈的小沙彌延伸成一格格影片底片
---

我們在做一支音樂 MV，有 6 個鏡頭要把 AI 畫好的圖變成會動的影片。原本用的線上工具點數用完了，最後改在 Google Colab 上跑開源模型 **Wan 2.2**，6 段一個晚上就做完。

**先講結論：**

- **要準備什麼**：Colab Pro（要有運算單元）、一張直式起始圖、Google 雲端硬碟。
- **花多少時間**：用 L4 顯示卡，一段 5 秒、720×1280 的影片大約 18 分鐘。
- **最容易忘的一步**：做完一定要「中斷連線並刪除執行階段」，不然閒置也會繼續扣點。

<figure class="infocard">
  <img src="/images/ai/colab-image-to-video/workflow.svg" alt="Colab 圖生影片五個步驟：準備起始圖、放進雲端硬碟、選 L4 並授權、執行程式、檢查影格後關掉執行階段" width="600" height="830" loading="lazy" />
  <figcaption>整個流程只有五步，最花時間的是等第 4 步跑完。</figcaption>
</figure>

## 為什麼選 Colab 和 Wan 2.2

線上生影片的服務很方便，但每段都要扣點，額度用完就得等下個月。Colab 是 Google 的線上筆記本，付費版可以租用 Google 的顯示卡，按使用時間扣「運算單元」。

[Wan 2.2](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B-Diffusers) 是阿里巴巴通義萬相團隊開源的影片模型，採 Apache 2.0 授權。我們用的是 **TI2V-5B** 這個版本，「TI2V」代表文字和圖片都能當起點。它體積比較小，24GB 記憶體的 L4 就跑得動，不一定要租最貴的 A100。

| 項目 | 我們的設定 |
|---|---|
| 顯示卡 | L4（24GB） |
| 輸出 | 720×1280 直式、24fps、121 格（約 5 秒） |
| 每段時間 | 約 18 分鐘（第一次要先下載模型，會再多等幾分鐘） |
| 每段花費 | 大約 1 點多運算單元 |

運算單元的費率會依顯示卡和方案調整，開始前可以在 Colab 右上角的資源面板看目前每小時扣多少。

## 準備起始圖

起始圖就是影片的第一格。模型會盡量保留這張圖的人物、服裝和場景，再讓它動起來。

- **用直式 9:16**：比例不對的話，程式會從中間裁切，邊緣的東西可能被切掉。
- **主角要清楚**：臉、手和重要道具不要太小，太小的地方動起來容易變形。
- **檔名用英文或編號**：例如 `S02.png`，之後寫程式比較不會出錯。

把圖放進雲端硬碟的一個資料夾，例如「我的雲端硬碟 / colab_video / 圖」。Colab 從這裡讀圖，做好的影片也存回同一個地方，關掉 Colab 檔案也不會不見。

## 在 Colab 執行

開一本新的 Colab 筆記本，先到「執行階段 → 變更執行階段類型」選 **L4 GPU**，再把下面的程式貼進一個儲存格執行。

```python
!pip -q install -U diffusers transformers accelerate ftfy imageio imageio-ffmpeg
from google.colab import drive
drive.mount("/content/drive")

import torch
from PIL import Image, ImageOps
from diffusers import AutoencoderKLWan, WanImageToVideoPipeline
from diffusers.utils import export_to_video

MODEL = "Wan-AI/Wan2.2-TI2V-5B-Diffusers"
vae = AutoencoderKLWan.from_pretrained(MODEL, subfolder="vae", torch_dtype=torch.float32)
pipe = WanImageToVideoPipeline.from_pretrained(MODEL, vae=vae, torch_dtype=torch.bfloat16)
pipe.enable_model_cpu_offload()  # 暫時用不到的部分先移到記憶體，L4 才放得下
pipe.vae.enable_tiling()

DIR = "/content/drive/MyDrive/colab_video"
img = ImageOps.fit(Image.open(f"{DIR}/圖/S02.png").convert("RGB"), (736, 1280))

frames = pipe(
    image=img,
    prompt="A young monk holds a lit lotus lamp, the flame grows bigger and brighter, "
           "the camera slowly pushes in. cinematic live-action, photorealistic, "
           "keep the exact faces and outfits of the start frame, no text",
    negative_prompt="cartoon, blurry, deformed face, morphing face, text, watermark, "
                    "camera shake, flame going out",
    height=1280, width=736, num_frames=121,
    num_inference_steps=30, guidance_scale=5.0,
    generator=torch.Generator("cpu").manual_seed(42),
).frames[0]
export_to_video(frames, f"{DIR}/影片/W1.mp4", fps=24)
```

執行到 `drive.mount` 時會跳出 Google 的授權視窗，要你同意 Colab 讀寫雲端硬碟。這一步只能自己按，按完程式才會繼續往下跑。

幾個設定的意思：

- **736×1280**：寬高最好是 32 的倍數，所以先做 736 寬。想要剛好 720 寬，之後再左右各裁 8 像素。
- **121 格、24fps**：剛好約 5 秒。格數再多，時間和記憶體都會增加很多。
- **seed（種子）**：同樣的圖、提示詞和種子，會跑出差不多的結果。想換一個版本，就把 42 改成別的數字。

要做好幾段時，模型只要載入一次。把生影片的部分寫成迴圈，或在新的儲存格只改圖片和提示詞再執行，可以省下每次重新載入的幾分鐘。

## 提示詞怎麼寫

我們把提示詞拆成三塊，每段只改第一塊，其他沿用：

<figure class="infocard">
  <img src="/images/ai/colab-image-to-video/prompt.svg" alt="提示詞三個部分：動作描述、每段共通的描述、負面提示" width="600" height="640" loading="lazy" />
  <figcaption>動作每段不同；共通描述和負面提示讓整支影片風格一致。</figcaption>
</figure>

- **動作只寫一件事**：5 秒很短，寫「火焰變大、鏡頭慢慢推近」就夠了。一次塞三四個動作，模型常常只做一半，或做得很怪。
- **我們用英文寫**：模型也看得懂中文，但我們這次統一用英文，比較好跟負面提示對照。可以先用中文想好，再請 AI 翻譯。
- **寫清楚「不要」的事**：負面提示是很好用的保險，下一段就是例子。

<figure>
  <img src="/images/ai/colab-image-to-video/w1-lamp.jpg" alt="小沙彌手捧蓮花燈，五格畫面中燈火越來越亮，鏡頭慢慢推近" width="1200" height="426" loading="lazy" />
  <figcaption>「燈火變亮、鏡頭推近」的成果，從影片中平均取出五格。</figcaption>
</figure>

## 一定要看過每一段：我們重做的那一段

有一段鏡頭，我們要的是：燈剛被風吹熄，小沙彌跪在雨中，只冒出一縷白煙。第一版的提示詞寫了「燈熄滅、冒煙、小沙彌難過」，跑出來的影片卻是小沙彌整個人趴到地上，燈還重新亮了起來。

<figure>
  <img src="/images/ai/colab-image-to-video/w4-before.jpg" alt="第一版：小沙彌從跪姿慢慢往前趴到地上" width="1200" height="426" loading="lazy" />
  <figcaption>第一版：人物越趴越低，跟音樂的情緒對不上。</figcaption>
</figure>

第二版改了三個地方：

1. **動作寫得更具體**：「燈全程不亮，只有熄掉的燈芯冒白煙；小沙彌維持同樣的跪姿和方向，只把頭稍微低下去；鏡頭固定不動。」
2. **負面提示加上不要的動作**：fire、lit lamp、lamp relighting、bowing to the ground、prostrating、standing up 等等。
3. **換一個種子**：從 42 改成 7。

<figure>
  <img src="/images/ai/colab-image-to-video/w4-after.jpg" alt="第二版：小沙彌維持跪姿，只有白煙從熄掉的燈往上飄" width="1200" height="426" loading="lazy" />
  <figcaption>第二版：維持跪姿，燈沒有再亮，白煙慢慢飄散。</figcaption>
</figure>

檢查的時候不要只看第一格和最後一格，至少平均抽五格來看，或直接從頭看一遍。很多問題出現在中段：臉慢慢變成別人、手指多一根、背景的字變成亂碼。

## 做完記得關掉，還有幾個常見錯誤

**關掉執行階段。** 影片存好後，到「執行階段 → 中斷連線並刪除執行階段」。只關掉瀏覽器分頁不一定會馬上停止，Colab 會繼續保留顯示卡一段時間，這段時間也在扣點。

**常見錯誤：**

- **`name 'ftfy' is not defined`**：同一個工作階段裡，先匯入了 diffusers 才安裝 ftfy 就會這樣。到「執行階段 → 重新啟動工作階段」後再從頭執行一次。
- **記憶體不足（CUDA out of memory）**：確認有加 `enable_model_cpu_offload()` 和 `enable_tiling()`，或先把格數降到 81 格（約 3.4 秒）試試。
- **跑很久沒有畫面更新**：Colab 的輸出偶爾會停住不更新。到雲端硬碟看影片檔有沒有出現，比盯著畫面可靠。我們就是因為只盯畫面，晚了半小時才發現程式早就出錯停下來。

## 可以請 AI 助理幫忙的部分

這次的流程大部分是請 AI 助理操作的：寫程式、在 Colab 排隊執行、等每段做完、抽影格檢查，最後關掉執行階段。我們只做了兩件事：按下雲端硬碟的授權，還有決定哪一段要重做。

如果你也想這樣分工，記得把要求講清楚：用哪張顯示卡、影片存在哪裡、哪些畫面不能出現，以及做完一定要關掉執行階段。

AI 影片的品質每次都會有落差，同樣的設定也可能跑出不同結果。把每段都當作「草稿」，看過、滿意了再放進作品裡。
