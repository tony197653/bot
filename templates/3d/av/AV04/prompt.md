# Mr omi｜大航海時代與香料貿易

製作 36 秒繁體中文、540×960、9:16、30fps 的《大航海時代：香料貿易改變世界》原創歷史地理短片。沿用 Mr omi 固定 MIT 版的原生 ThreeCanvas、NOINK 角色卡、3D 鎮景、正交/透視鏡頭及深度/法線墨線，InkPass → LensBlur → Bloom → NEUTRAL → Grade；以作者原生 a/b/tau/layersAt/XFADE 時間表，八鏡時間與中文字幕固定，不改成通用 PPT 或把原生圖層當普通視覺風格。R2 實作真原生 ThreeCanvas＋Remotion swangle、540×960、4× MSAA，LensBlur pre/main/near 16/64/32，並行度 1；角色是原創可愛扁平豆頭插畫的 2D 卡放置於真 3D 環境，不冒稱人物為全立體模型。暖色、明確分色、清楚線條、背景沉穩，保持作者連續運鏡節奏與景深，不可自創無關美學。市場：香料碗、胡椒、肉桂與天平，近景尺度明確，肉桂移外側，不遮秤桿，緩慢拉鏡。里斯本：低視角碼頭、船帆、貨袋搬運及光影，以景深顯出岸景；卡利卡特：原創角色交換貨袋、編織帶、雕花櫃檯和香料碗，適當拉鏡，不遮接貨動作。港口、角色、商貨皆原創概念插畫而非精確 15 世紀服飾、港口或特定人物重建。所有時間/章字固定安全區，5 次短轉場只同時淡化場景，不可同時顯示新舊標題；禁止加入歌曲或原作者影音。
八鏡原時間與內容：0–4 秒香料市場，以「香料，為什麼改變航線？」引出動機；4–8 秒先呈現葡萄牙船隊抵達前印度洋跨區貿易，13 世紀基爾瓦例證及藍色既有交易網；8–12 秒「1497 年　里斯本」，葡萄牙船隊為直接採購香料出航，非單一全部歷史原因；12–17 秒以金色航向繞非洲南端、沿東非海域前往印度，保留藍舊線及圖例，1497 從里斯本出發，1498 抵達卡利卡特；17–21 秒「1498 年　卡利卡特」，船隊抵達印度西岸、接入既存商路，不言葡萄牙創造原有貿易；21–26 秒雙線比較，原有商路仍在運作，金線將葡萄牙與印度西岸直接連起來；26–32 秒靜止 180 幀完整 6 秒讀圖題「1498 年，這趟航行改變了什麼？」A 開創印度洋貿易、B 繞非洲接入既有商路、C 穿越蘇伊士運河、D 向西抵達美洲，未到 f960 不顯示答案；32–36 秒揭「答案 B／繞非洲接入既有商路」，金線接上藍線、印度洋貿易早已存在，並保留史料 UNESCO／底圖 Natural Earth。基爾瓦只作既有貿易例證，不假裝首航停靠；其藍線是區域歷史交易聯繫，不是逐段船班。如重製，地圖依 Natural Earth 1:110m Land v4.1.0 公版的現代簡化地形，等距圓柱投影 x=156+4.05×經度、y=422−4.05×緯度；以本案 ThreeCanvas 海陸擠出預渲地圖及 SVG 向量航線同步縮放，標示「商路示意圖　非精確航跡」，無現代政治邊界、非 15 世紀海岸或逐日航跡；所有路線中心線進行 Shapely 地理交叉檢查（不等同精確描邊/測繪）。不得宣稱真學生實測、三民指定教材、實際航速或考題，原創閱讀題。
維持 f120/240/360/510/630 原 5 次短 crossfade（8/8/6/8/8 幀）；f780/960 正式讀題/答案界。既有地圖幀可依已驗原始 hash 逐 byte 復用，若跨環境重算不保證位元一致；把 701 地圖素材、379 精修原片及真正原生 3D 執行依賴區別。輸出完整 1080 幀的真實 36 秒 H.264（允許靜止讀題重複，不能假補幀），字幕、相鄰鏡頭、史地原理、非精確航線警語、360px 縮圖、全解碼、來源/授權、原作者原生技術與可重製 source 皆三方獨立驗收。保留原素材與原作者授權條件。

## 限制及來源
真3D場景＋2D角色卡；原創教學概圖，非精確航跡或實際港口重建。六秒讀題，非指定教材、學生實測或手機實機；無音軌。公司日後重製須核 Remotion 授權。
mromidev · 原作者 MIT；Natural Earth 公版；Remotion 另依授權
https://github.com/mromidev/claude-animated-shorts/tree/e3b817b6afc6cd413466d43f11ba31209e034bbf
UNESCO 首航手稿：https://media.unesco.org/sites/default/files/webform/mow001/portugal_first_voyage_vasco_da_gama_to_india.pdf#page=4
UNESCO 基爾瓦：https://whc.unesco.org/en/list/144
Smithsonian：https://asia.si.edu/whats-on/exhibitions/encompassing-the-globe-portugal-and-the-world-in-the-16th-and-17th-centuries/
Natural Earth 公版：https://www.naturalearthdata.com/about/terms-of-use/
Remotion 授權：https://www.remotion.dev/license
