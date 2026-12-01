# 文創系系網

文化創意與設計系的響應式系網範本，包含系所介紹、學習現場，以及可用關鍵字、年度、類別查詢的歷屆作品榮譽牆。網站以原生 HTML、CSS、JavaScript 製作，無需建置步驟，可部署為 Render Static Site。

## 本機預覽

直接用瀏覽器開啟 `index.html`，或在專案資料夾啟動任一靜態 HTTP 伺服器。

## 上傳到 GitHub

1. 在 GitHub 建立一個空白 repository。
2. 在此資料夾執行：

   ```bash
   git init
   git add index.html styles.css script.js render.yaml README.md
   git commit -m "Create cultural creative department website"
   git branch -M main
   git remote add origin https://github.com/你的帳號/你的repository.git
   git push -u origin main
   ```

若 GitHub 已建立 README 或其他初始檔案，請先將遠端 repository clone 到本機，再把網站檔案放進去並 commit/push。

## 部署到 Render

1. 登入 Render，選擇 **New + → Static Site**。
2. 連接剛才的 GitHub repository。
3. Render 會讀取根目錄的 `render.yaml`。設定 **Publish Directory** 為 `.`，Build Command 留空。
4. 建立 Static Site。之後推送到 `main` 時會自動部署。

也可以在 Render 建立站點時選擇 **Blueprint**，讓 Render 直接套用 `render.yaml`。

## 上線前請替換

- `script.js` 裡的 `projects` 陣列：請換成經過系上確認與授權的歷屆作品、作者、年度、類別與介紹。現在的內容皆為版面示意資料。
- `index.html` 中的系名、系辦聯絡方式、`hello@example.edu.tw`、年份與系所介紹。
- `index.html` 的示意主視覺與 `styles.css` 裡的作品圖形：可替換成獲授權的作品圖片。

作品圖片若要放在 repository，建議建立 `assets/` 資料夾並使用相對路徑；更新作品時同步推送到 GitHub，Render 便會自動部署。
