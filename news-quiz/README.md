# 新聞時事題組

這頁是「會考時事題組」的新聞題組練習。題目是自編模擬題，不是歷屆會考試題。

進入頁面會先看到題組清單，點一組後再按「開始作答」。每組是一段短文（有的有圖）加上數題，答完一題就看解說；來源出處只寫在詳解的「核對紀錄」，短文和題目裡不會出現。

## 資料怎麼放

- `sets.json`：一個陣列，裡面每個物件就是一則題組。
- `img/`：題組用的圖，檔名寫在該題組的 `image` 欄位（例如 `img/fig-autumn-rain.svg`）。沒有圖的題組把 `image`、`imageAlt` 設成 `null`。
- `index.html` 會依 `sets.json` 列出題組、計算題數，不要在頁面裡寫死「幾組幾題」。

## 怎麼加一個題組

1. 若有圖，把檔案放到 `img/`（建議用 SVG，手機上看字才夠清楚）。
2. 在 `sets.json` 陣列裡新增一筆（要每週放在最上面、讓最新的先出現，就把新物件插在陣列開頭）。必要欄位如下：

```json
{
  "id": "unique-kebab-id",
  "date": "2026-12-06",
  "title": "題組標題",
  "passage": "短文（不要寫來源網址或媒體名稱）",
  "image": "img/example.svg",
  "imageAlt": "圖在說什麼，簡短一句",
  "questions": []
}
```

3. `questions` 是這一組的題目陣列，一題一個物件。`id` 不要和其他題重複；`group` 要等於這個題組的 `id`；`lesson` 要等於 `title`；`passage` 要和題組的短文相同。`answer` 用 0–3 代表 A–D。詳解欄位沿用既有會考複習與閱測頁：`why`、`wrongReasons`（只列錯的選項）、`examFocus`、`commonMistake`、`extension`。解答寫到「知識延伸」為止，不顯示「資料來源」。`record` 只作內部核對，不會出現在學生畫面上。
4. 存檔後重新打開頁面即可，不用改 `index.html`。請再核對：短文和題幹沒有來源、圖在 360–390 寬度上看得出字、答案與詳解正確。

## 題目物件欄位

| 欄位 | 說明 |
|---|---|
| `id` | 唯一編號，例如 `nq16` |
| `type` | 固定填 `閱讀題組` |
| `difficulty` | `易`、`中` 或 `難` |
| `lesson` | 與題組 `title` 相同 |
| `stem` | 題幹 |
| `options` | 四個選項，順序 A–D |
| `answer` | 0＝A、1＝B、2＝C、3＝D |
| `explain` | 詳解（備用） |
| `why` | 詳解正文 |
| `wrongReasons` | 物件，鍵為 `A`–`D` 裡的錯項 |
| `examFocus` | 常考重點 |
| `commonMistake` | 易錯觀念 |
| `extension` | 知識延伸 |
| `record` | 內部核對紀錄（可含網址；不顯示給學生） |
| `group` | 與題組 `id` 相同 |
| `passage` | 與題組短文相同 |
| `image`、`imageAlt` | 有圖時與題組相同 |

第一批 5 組共 15 題的答案應為：1C 2A 3B 4A 5C 6D 7A 8B 9C 10D 11B 12C 13A 14D 15B。
