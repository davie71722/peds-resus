# 劑量核對表

供醫師、藥師逐列核對，由 `build.mjs` 產生，請改 `src/data.js`。

5B 有寫的以 5B 為準，院前 Midazolam 肌肉注射採竹縣手冊 M7；沒寫的急救內容用 2025 PALS／APLS。標「成人量」的上限是依一般成人劑量加的防呆。Amiodarone 50 mg/mL、Rocuronium 10 mg/mL、Morphine 10 mg/mL、Calcium 10% 為常見製劑濃度，請核對貴單位品項。

## 來源

- **5B**：新光兒科 5B 工作手冊 第 8 版，2025.01 修訂。5B 有寫的以 5B 為準
- **PALS 2025、NRP 2025**：2025 AHA/AAP 小兒高級救命術與新生兒復甦準則，APLS＋PALS 課程的最新依據。補 5B 沒寫的急救流程、電擊能量與急救後照護
- **APLS 2025**：兒童心搏過速、心搏過緩治療流程圖，依 2025 AHA 準則整理
- **APLS**：APLS＋PALS 中文教材：休克用藥、呼吸道、神經、代謝、毒物、新生兒、技術、評估
- **竹縣**：2026 新竹縣消防局到院前緊急救護作業流程手冊（2026.06）。院前 Midazolam 肌肉注射劑量、院前操作與轉送，不含 S8 新生兒、S9 小兒通用流程
- **小兒非創、小兒創傷、PBLS**：PHPLS 訓練教材，2026.07–08
- **TECC 2025**：TECC 兒童準則 2025.01，創傷與燒燙傷
- **PED Trauma**：小兒創傷病患處理重點，2025.07
- **臺大兒急 2008**：兒科急診基本處置建議。只補其他來源沒有的項目
- **身高推估**：WHO 兒童生長標準與 CDC 生長曲線中位數；色帶為 Broselow-Luten 體重分區

## 劑量

### 心跳停止

| 項目 | 途徑 | 劑量規則 | 範圍 | 出處 |
| --- | --- | --- | --- | --- |
| Epinephrine | IV/IO，每 3–5 分鐘 | 0.01 mg/kg，單次上限 1 mg（0.1 mg/mL） | 共用 | 5B p95、PALS 2025 |
| 第 1 次去顫 | 非同步 | 2 J/kg，單次上限 200 J | 共用 | PALS 2025 |
| 第 2 次去顫 | 非同步 | 4 J/kg，單次上限 200 J | 共用 | PALS 2025 |
| 第 3 次以後 | 非同步 | 4–10 J/kg，單次上限 200 J | 共用 | PALS 2025 |
| Amiodarone 第 1 劑 | IV/IO 推注 | 5 mg/kg，單次上限 300 mg（50 mg/mL） | 共用 | PALS 2025 |
| Amiodarone 第 2、3 劑 | IV/IO 推注 | 5 mg/kg，單次上限 150 mg（50 mg/mL） | 共用 | PALS 2025 |
| Lidocaine | IV/IO，可替代 Amiodarone | 1 mg/kg，單次上限 100 mg（2%，20 mg/mL） | 共用 | 5B p96 |
| 壓胸 | 每分鐘 100–120 下，中斷少於 10 秒 | 至少胸廓前後徑 1/3。單人 30:2，雙人 15:2；插管後每 2–3 秒通氣 1 次。嬰兒不用兩指按壓 | 共用 | PALS 2025 |
| AED 貼片 | 未滿 8 歲或未滿 25 kg | 手動去顫器優先；沒有兒童貼片時用成人貼片，兩片不可相碰。Zoll 兒童模式起始 50 J | 共用 | 小兒非創 2026.08 |
| 輸液快速灌注 | NS 或 LR | 20 mL/kg，單次上限 1,000 mL（成人量） | 共用 | 5B p47 |
| Magnesium sulfate | IV/IO | 25–50 mg/kg，單次上限 2,000 mg | 共用 | APLS 休克用藥 |
| Calcium gluconate 10% | IV/IO 慢推 | 60–100 mg/kg，單次上限 3,000 mg（100 mg/mL） | 共用 | APLS 休克用藥 |
| Calcium chloride 10% | IV/IO，中央靜脈優先 | 20 mg/kg，單次上限 1,000 mg（100 mg/mL） | 共用 | APLS 休克用藥 |
| NaHCO₃ 7% | IV 慢推，1:1 稀釋 | 1 mEq/kg，約 1 mL/kg。非常規用藥，需先有足夠通氣；不與其他急救藥混合 | 共用 | 5B p96 |
| Epinephrine 氣管內給藥 | 只在沒有 IV/IO 時 | 0.1 mg/kg，單次上限 2.5 mg（1 mg/mL 原液） | 急診 | 5B p95 |
| 收縮壓目標 | 避免低血壓 | 1–10 歲：70＋2×年齡是最低限，目標要高於這個數字，用輸液或升壓劑維持 | 共用 | 5B p1、PALS 2025 |

### 抽搐

| 項目 | 途徑 | 劑量規則 | 範圍 | 出處 |
| --- | --- | --- | --- | --- |
| Midazolam IM | 院前。大腿外側，5 mg/mL | 13 至未滿 40 kg 2.5 mg，40 kg 以上 5 mg。滿 5 分鐘未停可同劑量再給 1 次，累積最多 10 mg | 院前 | 竹縣手冊 M7 |
| Midazolam IM | 院內。沒有 IV 時，大腿外側 | 0.15–0.2 mg/kg，單次上限 10 mg | 急診 | 5B p16 |
| Lorazepam | IV，2–5 分鐘慢推 | 0.1 mg/kg，單次上限 4 mg（2 mg/mL） | 急診 | 5B p16、p90 |
| Midazolam | IV | 0.1–0.2 mg/kg，單次上限 10 mg | 急診 | 5B p16、p90 |
| Phenobarbital 新生兒首選 | IM，院內針劑不可 IV | 10–20 mg/kg（100 mg/mL） | 急診 | 5B p16、p91 |
| Levetiracetam | IV 10 分鐘 | 30–60 mg/kg，單次上限 2,500 mg（500 mg/5 mL） | 急診 | 5B p16、p93 |
| Valproic acid | IV，3–6 mg/kg/min | 15–30 mg/kg | 急診 | 5B p16 |
| Lacosamide | IV 3–5 分鐘 | 5–10 mg/kg | 急診 | 5B p16 |
| Phenytoin | IV，不快於 1 mg/kg/min | 15–18 mg/kg，單次上限 1,000 mg | 急診 | 5B p91 |
| Phenobarbital | IM | 15–20 mg/kg，單次上限 1,000 mg（100 mg/mL） | 急診 | 5B p91 |
| Diazepam 肛門給藥 | 沒有 IV 時 | 0.5 mg/kg，單次上限 10 mg | 急診 | 臺大兒急 2008 |
| Midazolam 負荷量 | IV，插管並進 PICU | 0.2 mg/kg，單次上限 10 mg | 急診 | 5B p16 |

### 喘、噎到

| 項目 | 途徑 | 劑量規則 | 範圍 | 出處 |
| --- | --- | --- | --- | --- |
| Combivent 噴霧 | 每 20 分鐘，共 3 次 | 氧氣驅動。目標 SpO₂ 高於 92% | 共用 | 5B p88、p28 |
| Ventolin 或 Berotec 吸入器 | 每 20 分鐘，共 3 次 | 6 歲以下加吸藥輔助艙。院前可協助用病童自備藥，間隔 1 分鐘 | 共用 | 5B p88 |
| Methylprednisolone | IV，每 12 小時 | 0.8 mg/kg，單次上限 24 mg | 急診 | 5B p28 |
| Magnesium sulfate | IV 滴注 20 分鐘 | 25–50 mg/kg，單次上限 2,000 mg | 急診 | APLS 休克用藥 |
| Epinephrine | IM，瀕臨呼吸衰竭 | 0.01 mg/kg，單次上限 0.3 mg（1 mg/mL 原液） | 共用 | 5B p95 |
| Aminophylline 負荷量 | IV 20 分鐘以上 | 6 mg/kg（250 mg/10 mL） | 急診 | 5B p87 |
| Epinephrine 噴霧 | 1 mg/mL 原液，加 NS 3 mL | 0.5 mL/kg，未滿 4 歲上限 2.5 mL，4 歲以上 5 mL。每 20 分鐘可重複，共 3 次 | 共用 | 5B p88 |
| Dexamethasone | PO、IM 或 IV | 0.6 mg/kg，單次上限 16 mg（5 mg/mL） | 急診 | 5B p87 |
| 完全阻塞、意識清楚 | 循環到排出或失去反應 | 還能咳嗽或說話時鼓勵咳嗽。失去反應立刻 CPR，吹氣前看口中，不盲挖。院前 4 回合仍未排出且意識清楚，可考慮 LifeVac | 共用 | PALS 2025、竹縣 M3 |

### 創傷燒燙

| 項目 | 途徑 | 劑量規則 | 範圍 | 出處 |
| --- | --- | --- | --- | --- |
| 輸液灌注 | 溫的 NS 或 LR | 20 mL/kg，單次上限 1,000 mL（成人量） | 共用 | 5B p47、竹縣 T0 |
| Fentanyl | IV 慢推或 IM，50 mcg/mL | 1–12 歲 1–2 mcg/kg。12 歲以上 0.5–1 mcg/kg，單次不超過 50 mcg。30–60 分鐘可重複。備 Naloxone | 急診 | 5B p93 |
| Morphine | IV 慢推或 IM | 0.1 mg/kg，單次上限 20 mg（10 mg/mL） | 急診 | TECC 2025 |
| Ketamine 止痛 | IV 慢推，3 個月以上 | 0.1–0.2 mg/kg（50 mg/mL） | 急診 | TECC 2025 |
| Mannitol 20% | 有腦疝脫且沒有休克 | 0.5–1 g/kg（20%） | 急診 | 5B p94 |
| 紅血球濃厚液 | 加溫，並給等量血漿 | 10 mL/kg | 急診 | 小兒創傷 2026.08、TECC 2025 |
| Tranexamic acid 負荷量 | IV 10 分鐘，傷後 3 小時內 | 15 mg/kg，單次上限 1,000 mg（成人量） | 急診 | TECC 2025 |
| 估計總血量 | 失血 30% 以上仍可能血壓正常 | 嬰兒 80、1–3 歲 75、3 歲以上 70 mL/kg。失血約 45% 才低血壓 | 共用 | 小兒創傷 2026.08、PED Trauma |
| 針刺減壓 | 張力性氣胸 | 首選第 5 肋間腋前線，次選第 2 肋間鎖骨中線。針長不超過 5 cm | 共用 | TECC 2025、小兒創傷 2026.08 |
| 胸管 | 依年齡 | 血胸選大號 | 急診 | 5B p2 |
| Cefazolin | IV，開放性骨折或胸部穿刺傷 | 30 mg/kg，單次上限 2,000 mg | 急診 | TECC 2025 |

### 發燒嘔吐

| 項目 | 途徑 | 劑量規則 | 範圍 | 出處 |
| --- | --- | --- | --- | --- |
| Acetaminophen | 口服，每 4–6 小時 | 10–15 mg/kg，單次上限 1,000 mg（成人量）（安佳熱 24 mg/mL） | 共用 | 5B p83 |
| Ibuprofen | 口服，每 6–8 小時 | 5–10 mg/kg，單次上限 140 mg（Idofen 20 mg/mL） | 共用 | 5B p83 |
| Diclofenac 塞劑 12.5 mg | 體溫 38.5°C 以上，每 6 小時 | 6–12 kg 半顆，之後每 12.5 kg 1 顆。腹瀉不適合。放入後夾緊 10–15 秒 | 共用 | 5B p83 |
| Ondansetron | IV 或 IM | 0.1 mg/kg，單次上限 4 mg。QT 延長、心臟病史小心 | 共用 | 竹縣 P4、TECC 2025 |

### 過敏

| 項目 | 途徑 | 劑量規則 | 範圍 | 出處 |
| --- | --- | --- | --- | --- |
| Epinephrine 肌肉注射 | 大腿前外側，5–15 分鐘可重複 | 0.01 mg/kg，單次上限 0.3 mg（1 mg/mL 原液） | 共用 | 5B p95 |
| 輸液快速灌注 | NS，10–15 分鐘 | 20 mL/kg，單次上限 1,000 mL（成人量） | 共用 | 5B p47 |
| Diphenhydramine | IV 或 IM | 1.25 mg/kg，單次上限 30 mg | 急診 | 5B p36、p85 |
| Hydrocortisone | IV | 7 mg/kg，單次上限 500 mg | 急診 | 5B p36 |
| Epinephrine 持續輸注 | 對 IM 與輸液無效 | 0.1–1 mcg/kg/min。0.6 × 體重 mg 加至 100 mL，1 mL/h = 0.1 mcg/kg/min | 急診 | 劑量 5B p95，泡法 APLS |

### 低血糖代謝

| 項目 | 途徑 | 劑量規則 | 範圍 | 出處 |
| --- | --- | --- | --- | --- |
| 葡萄糖 | IV/IO 慢推 | 新生兒 D10W 2 mL/kg；嬰兒 D10W 5；1 歲以上 D25W 2；青少年 D50W 1 mL/kg | 共用 | 5B p75、小兒非創 2026.08 |
| 處置門檻 | 嬰兒與兒童不同 | 出生 4 小時內 40、4–24 小時 45、滿 24 小時 50；嬰兒 45、其餘 60 | 共用 | 5B p75、小兒非創 2026.08 |
| Glucagon | IM，打不到 IV 時 | 未滿 20 kg 0.5 mg，20 kg 以上 1 mg | 急診 | APLS 神經 |
| Mannitol 20% | IV 20–30 分鐘 | 0.5–1 g/kg（20%） | 急診 | 5B p94、p18 |
| Calcium gluconate 10% | IV 慢推，心電圖有變化時 | 60–100 mg/kg，單次上限 3,000 mg（100 mg/mL） | 急診 | APLS 休克用藥 |
| 胰島素加葡萄糖 | 30 分鐘以上 | RI 0.1 U/kg 加入 D25W 2 mL/kg，可重複或接 0.1 U/kg/h | 急診 | 5B p95 |
| NaHCO₃ 7% | IV 慢推，1:1 稀釋 | 1 mEq/kg，約 1 mL/kg | 急診 | 5B p96 |
| 第 1 小時輸液 | NS，30–60 分鐘 | 10–20 mL/kg，單次上限 1,000 mL（成人量） | 急診 | APLS 代謝 |
| 胰島素持續輸注 | 輸液開始後才給 | 0.1 U/kg | 急診 | APLS 代謝 |
| Hydrocortisone | 腎上腺危象，IV 或 IM | 未滿 4 歲 50 mg，4 歲以上 100 mg。同時 NS 20 mL/kg 並補糖 | 急診 | APLS 代謝 |
| 3% NaCl | 低血鈉抽搐或昏迷，1 小時 | 12 mL/kg 約升 10 mEq/L。目標到 125 或症狀改善就停 | 急診 | APLS 代謝 |

### 休克輸液

| 項目 | 途徑 | 劑量規則 | 範圍 | 出處 |
| --- | --- | --- | --- | --- |
| 輸液快速灌注 | NS 或 LR，10–15 分鐘 | 20 mL/kg，單次上限 1,000 mL（成人量） | 共用 | 5B p47 |
| 低血壓下限 | 收縮壓低於此值即失償性休克 | 1–10 歲：70＋2×年齡。新生兒 60、嬰兒 70、10 歲以上 90 | 共用 | 5B p1、APLS 技術 |
| 保守灌注量 | 心臟或腎臟疑慮時 | 10 mL/kg，單次上限 500 mL（成人量） | 共用 | 小兒非創 2026.08 |
| 維持輸液 | 4-2-1 法 | 前 10 kg 每公斤 4、次 10 kg 每公斤 2、其餘每公斤 1 mL/h。IICP 疑慮時給 80% | 急診 | TECC 2025、5B p17 |
| 紅血球濃厚液 | 加溫 | 10 mL/kg | 共用 | 小兒創傷 2026.08 |
| Epinephrine | 0.1–1 mcg/kg/min | 0.6 × 體重 mg 加至 100 mL，1 mL/h = 0.1 mcg/kg/min。最高 5 mcg/kg/min | 急診 | 劑量 5B p95，泡法 APLS、臺大兒急 |
| Norepinephrine | 0.05–0.1 mcg/kg/min 起 | 0.6 × 體重 mg 加至 100 mL（D5W），1 mL/h = 0.1 mcg/kg/min。最高 2 mcg/kg/min | 急診 | APLS 休克用藥 |
| Dopamine 預混液 | 400 mg/250 mL | 1–20 mcg/kg/min，中劑量 5–15。最高 50 | 急診 | 5B p95 |
| Dobutamine | 2.5–15 mcg/kg/min | 6 × 體重 mg 加至 100 mL，1 mL/h = 1 mcg/kg/min。最高 40 mcg/kg/min | 急診 | 劑量 5B p95，泡法 APLS |
| Hydrocortisone | 懷疑腎上腺不足 | 未滿 4 歲 50 mg，4 歲以上 100 mg，IV 或 IM | 急診 | APLS 代謝 |
| PGE1 | 0.05–0.1 mcg/kg/min | 新生兒休克或發紺、懷疑動脈導管依賴性心臟病。約一成會呼吸中止，備好氣道 | 急診 | 5B p101 |

### 插管

| 項目 | 途徑 | 劑量規則 | 範圍 | 出處 |
| --- | --- | --- | --- | --- |
| 氣管內管 | 有囊優先，新生兒用無囊 | 滿 1 歲有囊 3.5＋年齡/4，深度為管徑 × 3。新生兒依體重查表。上下各備半號 | 共用 | 5B p2、APLS 新生兒 |
| 喉罩 LMA | 依體重 | 依體重 | 共用 | APLS 呼吸道 |
| i-gel | 依體重，不充氣 | 體重落在兩號之間時兩號都備。未滿 20 kg 注意會厭反折 | 共用 | 原廠標示、小兒創傷 2026.08 |
| 喉頭鏡葉片、NG、抽吸 | 依年齡 | 嬰幼兒用直葉片 | 共用 | 5B p2 |
| 有脈搏時正壓通氣 | 每 2–3 秒 1 口 | 每口約 1 秒，看到胸部起伏就好。頭部外傷：兒童 20、嬰兒 25 次/分 | 共用 | PBLS 2026.08、竹縣 T1 |
| 氣管內管，無囊 | 備用 | 滿 1 歲：4＋年齡/4。目前建議優先用有囊 | 共用 | 5B p2 |
| Ketamine | IV 誘導 | 1–2 mg/kg（50 mg/mL） | 急診 | 5B p93、APLS 呼吸道 |
| Midazolam | IV 誘導 | 0.2 mg/kg，單次上限 10 mg | 急診 | APLS 呼吸道 |
| Rocuronium | IV | 1 mg/kg（10 mg/mL） | 急診 | APLS 呼吸道 |
| Fentanyl | IV 慢推，50 mcg/mL | 1–12 歲 1–2 mcg/kg。12 歲以上 0.5–1 mcg/kg，單次不超過 50 mcg。30–60 分鐘可重複 | 急診 | 5B p93 |
| Lidocaine 前置 | IV，插管前 3 分鐘 | 1.5 mg/kg，單次上限 100 mg（2%，20 mg/mL） | 急診 | APLS 呼吸道 |
| 緊急頸前氣道 | 須線上醫療指導同意 | 針刺：30–45 度朝腳側，邊進邊抽到氣泡；接 3 mL 空針筒與 7.0 管轉接頭。吸吐比 1:4–1:5，完全阻塞時大於 1:8 | 共用 | 竹縣 A3 |

### 心律不整

| 項目 | 途徑 | 劑量規則 | 範圍 | 出處 |
| --- | --- | --- | --- | --- |
| 疑似 SVT 的心率 | 窄 QRS（0.09 秒以內），沒有正常 P 波 | RR 間隔固定、突然發作。先排除發燒、脫水、疼痛造成的竇性頻脈 | 共用 | APLS 2025 心搏過速 |
| Adenosine 第 1 劑 | 近心端靜脈 1–2 秒推完 | 0.1 mg/kg，單次上限 6 mg（6 mg/2 mL） | 共用 | 5B p94、APLS 2025 心搏過速 |
| Adenosine 第 2 劑 | 同上 | 0.2 mg/kg，單次上限 12 mg（6 mg/2 mL） | 共用 | 5B p94、APLS 2025 心搏過速 |
| 同步整流第 1 次 | 不穩定：意識改變、休克、低血壓 | 0.5–1 J/kg，單次上限 100 J | 共用 | APLS 2025 心搏過速 |
| 同步整流第 2 次 | 按下 SYNC | 2 J/kg，單次上限 200 J | 共用 | APLS 2025 心搏過速 |
| Amiodarone | IV 滴注 20–60 分鐘 | 5 mg/kg，單次上限 300 mg（50 mg/mL） | 急診 | APLS 2025 心搏過速 |
| Epinephrine | IV/IO，每 3–5 分鐘 | 0.01 mg/kg，單次上限 1 mg（0.1 mg/mL） | 共用 | 5B p95、APLS 2025 心搏過緩 |
| Atropine | IV/IO，每 3–5 分鐘 | 0.02 mg/kg，單次上限 0.5 mg（1 mg/mL） | 共用 | 5B p94 |

### 止痛鎮靜

| 項目 | 途徑 | 劑量規則 | 範圍 | 出處 |
| --- | --- | --- | --- | --- |
| Ketamine | IV | 1 mg/kg（50 mg/mL） | 急診 | 5B p19、p93 |
| Midazolam | IV 2–3 分鐘 | 6 個月–5 歲 0.05–0.1；6–12 歲 0.025–0.05 mg/kg。2 mg/2 mL 即 1 mg/mL，抽藥前看濃度 | 急診 | 5B p90–91 |
| Fentanyl | IV 慢推，50 mcg/mL | 1–12 歲 1–2 mcg/kg。12 歲以上 0.5–1 mcg/kg，單次不超過 50 mcg。30–60 分鐘可重複 | 急診 | 5B p93 |
| Diphenhydramine 治療 EPS | IV 或 IM | 1–1.25 mg/kg，單次上限 30 mg | 急診 | 5B p90、p36 |
| Haloperidol | IM，躁動 | 0.025–0.075 mg/kg，單次上限 5 mg | 急診 | APLS 休克用藥 |
| Chloral hydrate 10% | 口服或灌腸，30–60 分鐘前 | 50 mg/kg，單次上限 1,000 mg（100 mg/mL） | 急診 | 5B p93 |

### 中毒

| 項目 | 途徑 | 劑量規則 | 範圍 | 出處 |
| --- | --- | --- | --- | --- |
| Naloxone | IV/IO/IM，2 分鐘可重複 | 0.1 mg/kg，單次上限 2 mg | 共用 | APLS 休克用藥 |
| 活性碳 | 口服或鼻胃管，1 小時內 | 1 g/kg，單次上限 50 g | 急診 | APLS 毒物 |
| N-acetylcysteine 首劑 | 口服 | 140 mg/kg | 急診 | 5B p84 |
| N-acetylcysteine 靜脈首劑 | 60 分鐘 | 150 mg/kg | 急診 | APLS 毒物 |
| Flumazenil | IV 15 秒 | 0.01 mg/kg，單次上限 0.2 mg | 急診 | APLS 休克用藥 |
| Atropine 有機磷中毒 | IV/IO，每 5–10 分鐘 | 0.05–0.1 mg/kg（1 mg/mL） | 共用 | APLS 休克用藥 |
| Pralidoxime | IV 30 分鐘 | 25 mg/kg | 急診 | APLS 毒物 |
| NaHCO₃ 三環抗鬱劑 | IV 推注 | 1–2 mEq/kg | 急診 | APLS 毒物 |
| Hydroxocobalamin | IV 15 分鐘 | 70 mg/kg，單次上限 5,000 mg | 共用 | TECC 2025 |
| Glucagon 乙型阻斷劑過量 | IV 超過 1 分鐘 | 0.05–0.1 mg/kg，單次上限 5 mg | 急診 | APLS 毒物 |
| 胰島素 鈣離子阻斷劑過量 | IV，同時給葡萄糖與鈣 | 1 U/kg | 急診 | APLS 毒物 |
| Methylene blue 1% | IV 5 分鐘以上 | 1–2 mg/kg（10 mg/mL） | 急診 | APLS 毒物 |

### 新生兒

| 項目 | 途徑 | 劑量規則 | 範圍 | 出處 |
| --- | --- | --- | --- | --- |
| 正壓通氣 | 60 秒內開始：無呼吸、喘息或心率低於 100 | 35 週以上從室內空氣開始。心率上升才算有效，無效做 MRSOPA | 共用 | NRP 2025、APLS 新生兒 |
| 壓胸 | 有效通氣 30 秒後心率仍低於 60 | 雙拇指環抱，胸骨下 1/3，深度胸廓 1/3，100% 氧氣。60 秒後看心率 | 共用 | NRP 2025、APLS 新生兒 |
| Epinephrine | 臍靜脈或 IO，每 3–5 分鐘 | 0.01–0.03 mg/kg（0.1 mg/mL） | 共用 | APLS 新生兒 |
| 輸液灌注 | NS，疑似失血 | 10 mL/kg | 共用 | APLS 新生兒 |
| D10W | IV 2–3 分鐘 | 2 mL/kg | 共用 | 5B p75 |
| Epinephrine 氣管內給藥 | 臍靜脈準備好之前 | 0.05–0.1 mg/kg（0.1 mg/mL） | 急診 | APLS 新生兒 |
