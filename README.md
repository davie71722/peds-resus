# 兒科急救尺

急診與到院前救護用的兒科劑量速查網頁。輸入體重，或在色帶上點身高，立刻算出藥物毫升數、電擊焦耳、管徑與輸液量。

網站：https://davie71722.github.io/peds-resus/

單一 HTML 檔，沒有外部連線。以網址開啟過一次後可離線使用，也可以「加入主畫面」。

## 功能

- 輸入體重或身高，首頁立刻列出最常用的數字：抽搐、退燒、哮吼、過敏、低血糖、輸液、CPR、去顫、內管、喉罩，以及同齡正常生命徵象
- 分類依兒科急診與救護常見程度排列，心跳停止與 CPR 計時固定在最上面
- 每一列只顯示要抽多少、途徑和濃度，其他細節點開才看
- 急診／院前切換。院前 Midazolam 肌肉注射採新竹縣手冊 M7，其餘劑量兩邊相同。第一次使用預設院前，之後記住選擇
- Epinephrine 稀釋步驟，依體重直接算出要抽幾毫升
- CPR 計時：2 分鐘換手、Epinephrine 滿 3 分鐘提醒、110 節拍、時間紀錄與複製
- 兒童評估三角、GCS、Apgar、燒燙傷輸液、任意泡法換算
- 搜尋學名、商品名、症狀

## 內容依據

「新光兒科 5B 工作手冊 2025.01」有寫的以 5B 為準（院前 Midazolam 肌肉注射例外，採新竹縣手冊 M7），沒寫的急救內容用 2025 PALS／APLS 最新準則。畫面不顯示出處，逐列出處與頁碼見 [docs/SOURCES.md](docs/SOURCES.md)。

## 安全設計

- 單次上限自動套用並標示「已達上限」
- 體重與年齡或身高差距過大會提醒
- 體重輸入 30 分鐘後會問是否同一位病童
- 體重與紀錄只存在該分頁，關閉就消失，不上傳

這是臨床輔助計算，不取代醫師判斷與線上醫療指導。更新劑量後，上線前請由醫師或藥師核對。

## 修改

| 檔案 | 內容 |
| --- | --- |
| `src/data.js` | 所有劑量、說明、出處，以及分類與首頁的順序 |
| `src/calc.js` | 計算、體重推估、管徑表 |
| `src/app.js`、`src/style.css`、`src/template.html` | 畫面 |

```sh
node build.mjs                      # 產生 index.html、dist/artifact.html 與 docs/SOURCES.md
node --test tests/calc.test.mjs     # 計算測試
node tests/ui.test.cjs              # 操作測試，需要 playwright
```

改版時把 `sw.js` 的版本號加 1。數字字型 Barlow Semi Condensed 採 SIL OFL 授權，見 `src/BARLOW-OFL.txt`。
