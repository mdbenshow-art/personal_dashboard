# 🌌 個人專屬名字與即時時鐘儀表板 (Personal Dashboard)

這是一個為 **林仕斌** 量身打造的精美個人儀表板網頁。採用了現代流行的**毛玻璃風格 (Glassmorphism)** 與宇宙深色漸層背景，並內建了動態漂浮微粒與即時日期時間顯示。

本專案已設定準備部署至 **GitHub Pages**。

---

## 🔗 線上預覽 (Live Demo)
部署完成後，您將可以透過以下網址在任何裝置上開啟您的個人儀表板：
👉 **[https://mdbenshow-art.github.io/](https://mdbenshow-art.github.io/)**

---

## ✨ 核心特色
1. **🌌 現代毛玻璃美學 (Glassmorphism)**
   - 採用半透明卡片設計、柔和邊框發光與背景高斯模糊（Backdrop Filter），呈現極具質感的未來科技感。
2. **✨ 動態背景微粒 (Floating Particles)**
   - 背景內建隨機慢速漂浮的 CSS 動態發光微粒，讓整個儀表板充滿生命力與呼吸感。
3. **📝 互動式姓名編輯**
   - 支援點擊名字或右側編輯按鈕 `📝` 即可當場變更展示姓名。
   - 整合 `localStorage` 技術，變更後的名字會永久儲存在瀏覽器中，即使重整網頁或關機也不會遺失。
4. **🌅 智能時段問候 (Contextual Greeting)**
   - 根據您當前的系統時間，自動切換溫馨問候語：
     - `🌅 05:00 - 11:59`：早上好
     - `☀️ 12:00 - 13:59`：午安
     - `☕ 14:00 - 17:59`：下午好
     - `🌙 18:00 - 04:59`：晚上好
5. **⏰ 即時動態時鐘**
   - 精確到秒的即時更新時鐘，搭配規律閃爍的時間分隔冒號，動態感十足。
6. **💡 每日隨機心靈小語**
   - 每次重新整理網頁時，底部會隨機輪播溫馨、勵志的短語，為您帶來滿滿的正能量。

---

## 📂 專案檔案結構
```text
personal_dashboard/
├── index.html     # 網頁骨架、載入 Google Fonts 與 FontAwesome 圖示
├── style.css      # 視覺樣式、毛玻璃卡片、發光背景與微粒動畫
├── script.js      # 時間更新、LocalStorage 儲存、問候語與語錄邏輯
└── README.md      # 專案說明文件（本檔案）
```

---

## 🚀 本地執行方法
這是一個純前端設計的網頁，不需要任何安裝或伺服器，只需以下步驟：
1. 下載或複製本專案資料夾 `personal_dashboard` 到您的電腦。
2. 按兩下左鍵開啟 **`index.html`**。
3. 網頁將自動透過您的預設瀏覽器（例如 Chrome、Edge、Safari）開啟。

---

## 🛠️ GitHub Pages 部署指引
若要在 GitHub 上啟用您的專案網頁：

1. **建立 GitHub 儲存庫**：
   - 前往 [GitHub 建立新儲存庫](https://github.com/new)。
   - 儲存庫名稱 (Repository Name) 必須設定為：`mdbenshow-art.github.io`
   - 設為 **Public**（公開），不要勾選任何初始化選項（README、.gitignore 等）。

2. **推送至 GitHub**：
   - 打開您的終端機（Terminal / PowerShell），切換至此專案目錄並執行：
     ```bash
     git push -u origin main
     ```
   - 依照提示完成 GitHub 帳號驗證。

3. **啟用 GitHub Pages**：
   - 推送成功後，前往 GitHub 儲存庫的 **Settings** -> **Pages**。
   - 確認 **Build and deployment** 下方的 Source 為 **Deploy from a branch**。
   - Branch 選擇 `main`，資料夾選擇 `/ (root)`，然後點擊 **Save**。
   - 等待大約 1-2 分鐘，即可透過 `https://mdbenshow-art.github.io/` 瀏覽您的專案！

---

## 🎨 自訂與修改
如果您未來想要調整背景色或是文字，可以使用任何文字編輯器（如 Notepad, VS Code）直接修改：
- **調整背景或發光微粒顏色**：打開 `style.css` 並修改頂部的 `:root` 變數。
- **編輯語錄清單**：打開 `script.js` 頂部的 `quotes` 陣列。
