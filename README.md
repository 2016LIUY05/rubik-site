# 我的魔方教學網站

這是一個用 [Astro](https://astro.build) 建立的靜態網站，託管在 **Netlify**（免費）。
適合放：比賽紀錄心得、免費教學影片、課程介紹、小額贊助。

---

## 一、網站有什麼

| 頁面 | 路徑 | 用途 |
| --- | --- | --- |
| 首頁 | `/` | 個人品牌＋最新內容 |
| 關於我 | `/about/` | 選手成績、教學理念 |
| 比賽紀錄 | `/blog/` | 心得、復盤（部落格） |
| 免費教學 | `/lessons/` | 教學影片＋文字重點 |
| 課程 | `/courses/` | 課程介紹＋報名 |
| 贊助 | `/support/` | 小額贊助管道 |
| 聯絡 | `/contact/` | 聯絡方式 |

---

## 二、本機開發（選用）

需要先安裝 [Node.js](https://nodejs.org)（18 以上）。npm 會隨 Node 一起裝好。

```bash
npm install      # 安裝依賴
npm run dev      # 啟動開發伺服器（預設 http://localhost:4321）
npm run build    # 產生正式網站（輸出到 dist/）
```

---

## 三、部署到 Netlify（正式上線）

### 方式 A：用 GitHub 自動部署（推薦）

1. 把這個資料夾推到 GitHub 的儲存庫（repository）：
   - 在 GitHub 建立新 repo
   - 把 `rubik-site` 資料夾內的檔案上傳上去（或用 Git 指令）
2. 到 [Netlify](https://app.netlify.com) 註冊／登入
3. 點 **「Add new site → Import an existing project」**，選擇 GitHub
4. 選你的 repo，Netlify 會自動讀取 `netlify.toml`（build 指令已寫好）
5. 按 **Deploy**，幾分鐘後就會得到一個網址，例如 `https://xxxx.netlify.app`

之後每次你在 GitHub 更新內容，Netlify 會**自動重新部署**，你什麼都不用做。

### 方式 B：直接拖曳上傳（更簡單，但每次要手動）

1. 本機執行 `npm run build`
2. 到 Netlify 的 **「Deploy manually → Drag and drop」**
3. 把 `dist` 資料夾拖進去，完成

> 建議用方式 A，之後發文會輕鬆很多。

### 綁自己的網域（選用）

到 Netlify → 你的網站 → **Domain settings**，買一個網域或用你已有的網域綁上去。
綁好後，記得去 `src/site.config.js` 把 `url` 改成你的網域，再重新部署一次。

---

## 四、日常更新（重要！）

### 1. 改你的名字、社群、金流連結

全部集中在 **`src/site.config.js`**，改完存檔、重新部署即可。

### 2. 新增一篇「比賽紀錄／心得」

- 到 `src/content/posts/`，複製一個 `.md` 檔案
- 檔名改成英文代號（例如 `2025-12-20-kaohsiung.md`）
- 修改最上方 `---` 之間的欄位，再寫內容

```yaml
---
title: "文章標題"
description: "給搜尋引擎看的一句話摘要"
date: "2025-12-20"
category: "比賽紀錄"      # 或 "心得"
tags: ["3x3", "公開賽"]
---
（這裡開始寫內文）
```

### 3. 新增一支「教學影片」

- 到 `src/content/lessons/`，複製一個 `.md` 檔案
- 把 `youtube` 欄位換成你的影片 ID
  - 例如 YouTube 網址 `https://youtu.be/AbCdEf123`，ID 就是 `AbCdEf123`

```yaml
---
title: "教學標題"
description: "一句話摘要"
date: "2025-12-20"
youtube: "AbCdEf123"       # ← 影片 ID
level: "初階"              # 初階 / 中階 / 進階
category: "3x3"
duration: "8:24"
tags: ["十字"]
---
（這裡寫文字教學重點，搭配影片）
```

> ⚠️ 設定 `draft: true` 的檔案不會出現在網站上（草稿）。

---

## 五、給搜尋引擎看到（SEO）

- 網站已內建 sitemap（`/sitemap-index.xml`）與 RSS（`/rss.xml`）
- **每支影片一定要寫文字重點**，Google 才能搜到你的內容
- 上線後到 [Google Search Console](https://search.google.com/search-console) 提交網址，加快收錄
- 記得把網址放到你的 Instagram 個人簡介，把 IG 粉絲導流過來

---

## 六、常見問題

**Q：為什麼影片要放 YouTube，不直接放網站？**
A：YouTube 免費、無限流量，而且本身就是第二大搜尋引擎，會幫你帶人來。

**Q：贊助金流怎麼接？**
A：目前使用 Ko-fi，連結已填在 `src/site.config.js` 的 `donation.koFi`。之後想加綠界／Line Pay 也可以再補，沒填的會自動顯示「即將開放」。

---

## 七、網域購買建議

| 選項 | 適合 | 費用（參考） | 注意 |
| --- | --- | --- | --- |
| **Cloudflare** | `.com` 等國際網域 | 約 US$10／年（約 NT$300–350），**續約同價** | 不賣 `.tw`；需信用卡；無台灣發票；網域必須留在 Cloudflare DNS |
| **台灣註冊商**（智邦、遠振…） | `.tw`、`.com.tw` | 首年約 NT$300–600，續約較貴 | 可超商付款、有台灣發票 |
| **Porkbun / Namecheap** | 想用 PayPal 付款的 `.com` | 約 US$10–12／年 | 國際註冊商，介面英文 |

**接到 Netlify 的小提醒**：在 Cloudflare DNS 新增 CNAME 指向 `你的站.netlify.app` 時，請設成 **「僅 DNS（灰色雲）」**，不要開橙色雲端代理，讓 Netlify 自己處理 HTTPS 憑證。

**建議**：能接受 `.com` 就選 Cloudflare（最便宜、續約不漲價）；想要 `.tw` 就用台灣註冊商。

> ⚠️ **Cloudflare 首次購買卡住？** 它要求帳號內至少有一個「網站（Zone）」才能買網域。
> 解法：Cloudflare 首頁 → **Add a site（新增網站）** → 輸入你要的網域（例如 `lyfcube.com`）→ 方案選 **Free** → 再回到 **Domain Registration** 購買。
> 若仍卡住，可改用 **Porkbun／Namecheap** 購買（支援 PayPal），再把 DNS 指到 Netlify。

---

## 八、把網域轉移到 Cloudflare（降低續約費）

> 適用：在別家註冊 `.com`，想改用 Cloudflare 的便宜續約價（約 US$10.44／年）。
> 注意：Cloudflare 不支援 `.tw`，只有 `.com` 等國際網域能轉移。

### 轉移前準備

1. 確認網域**已滿 60 天**（剛註冊或剛轉移的網域，ICANN 規定要等 60 天才能再轉）。
2. 到原註冊商後台：
   - **解除轉移鎖定**（Registrar Lock／Transfer Lock）
   - 取得 **EPP 授權碼**（Auth Code／Transfer Code）
   - 確認網域的**聯絡 email 能收信**（轉移同意信會寄到那裡）
3. 先記下目前的 **DNS 紀錄**（尤其是指向 Netlify 的 CNAME），轉移後要在 Cloudflare 重建。

### 轉移步驟

1. 登入 [Cloudflare](https://dash.cloudflare.com)，到 **Domain Registration → Transfer Domains**。
2. 輸入你的網域，按 Transfer。
3. 輸入原註冊商給的 **EPP 授權碼**。
4. 付款（Cloudflare 轉移費約 US$10.44，會**自動延長一年**效期）。
5. 到信箱點擊 **轉移確認信**（有些原註冊商也會寄確認信，記得同意）。
6. 等 **5–7 天**，轉移完成。

### 轉移完成後

1. 到 Cloudflare **DNS** 頁面，把記錄指向 Netlify：
   - `@` → CNAME `你的站.netlify.app`
   - `www` → CNAME `你的站.netlify.app`
   - **兩筆都設「僅 DNS（灰色雲）」**
2. 到 Netlify → **Domain settings** 確認網域已連上、HTTPS 正常。
3. 之後每年自動續約，約 US$10.44。

### 小提醒

- 轉移期間網站通常**不會中斷**（DNS 設定正確就沒事）。
- 轉移後續約價固定在成本價，不會被漲價。
- 嫌麻煩也可以不轉，直接接受原註冊商的續約價（一年多約 US$7.6）。
