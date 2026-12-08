# 客韻靈感庫 Hakka Vibe Studio

純 HTML5 + CSS3 + Vanilla JavaScript 的單頁式網頁應用，**無需後端、無需建置**。

- **分頁一：客語與多國語拼音對照**　客語拼音、IPA、注音符號、英語／日語近似發音提示；四縣／海陸腔切換；即時關鍵字搜尋與分類篩選。
- **分頁二：客語歌曲創作靈感產生器**　選主題與曲風，一鍵「隨機靈感」或「生成創作企劃」，產出客語歌詞（含拼音）與 Suno／Udio 英文 Prompt，附一鍵複製與 Toast 提示。

## 專案結構

```
├── index.html     # 頁面骨架
├── style.css      # 藍染 / 油桐花白 / 柿餅橘 配色與響應式
├── data.js        # 內建資料：詞彙、主題、曲風
├── logic.js       # 純邏輯：搜尋篩選、企劃生成（不依賴 DOM）
├── app.js         # 介面互動：分頁、渲染、複製、Toast
├── render.yaml    # Render 靜態網站設定（Blueprint）
└── README.md
```

## 本機預覽

直接用瀏覽器開啟 `index.html` 即可；或：

```bash
python3 -m http.server 8000
# 開啟 http://localhost:8000
```

## 發布到 GitHub

```bash
git init
git add .
git commit -m "feat: Hakka Vibe Studio"
git branch -M main
git remote add origin https://github.com/<你的帳號>/hakka-vibe-studio.git
git push -u origin main
```

## 部署到 Render（Static Site，免費）

**方式 A：Blueprint（推薦）**
1. 登入 [Render](https://render.com)，點 **New → Blueprint**。
2. 連結你的 GitHub 儲存庫，Render 會讀取 `render.yaml` 自動建立服務。
3. 點 **Apply**，等待部署完成即可取得網址。

**方式 B：手動建立**
1. **New → Static Site**，選擇你的儲存庫。
2. **Build Command** 留空（或填 `echo ok`）。
3. **Publish Directory** 填 `.`
4. 按 **Create Static Site**。

之後每次 `git push` 到 `main`，Render 會自動重新部署。

## 資料與發音說明

- 拼音採教育部客語拼音風格，不標調號；聲調以 IPA 調值與調類呈現。
- 四縣調值：陰平 24、陽平 11、上聲 31、去聲 55、陰入 2、陽入 5。
- 海陸調值：陰平 53、陽平 55、上聲 24、去聲 11（簡化）、陰入 5、陽入 2。
- 注音、英語／日語提示皆為**近似標示**，正式使用前請對照教育部《臺灣客家語常用詞辭典》或請母語者校對。
- Suno／Udio 對客語支援有限，歌詞欄採拼音並多次重生，可提高接近度。

## 自訂內容

所有內容都在 `data.js`：新增詞彙加進 `HV.VOCAB`、新增主題加進 `HV.THEMES`、新增曲風加進 `HV.STYLES`，存檔重新整理即生效。
