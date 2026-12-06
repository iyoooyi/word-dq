// =========================================================================
// WORD QUEST 英語勇者傳說 - 全書 30 章 × 133 單元目錄與情境聽力題庫
// =========================================================================

window.CHAPTER_CATALOG = [
  { ch: 1, title: 'Ch.1 人物', units: [
    { u: 1, name: '人生階段 Life Stages', icon: '🏡' },
    { u: 2, name: '王國 A Kingdom', icon: '🏰' },
    { u: 3, name: '稱呼 Forms of Address', icon: '🎩' }
  ]},
  { ch: 2, title: 'Ch.2 職業', units: [
    { u: 4, name: '藝術家與表演者 Artists & Performers', icon: '🎨' },
    { u: 5, name: '職稱 Job Titles', icon: '👮' },
    { u: 6, name: '專家 Professionals (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 7, name: '服務與媒體 Services & Media', icon: '📰' },
    { u: 8, name: '在辦公室 In an Office', icon: '💼' },
    { u: 9, name: '銷售 Sales', icon: '🏪' },
    { u: 10, name: '成功方法 Ways to Achieve Success', icon: '🏆' }
  ]},
  { ch: 3, title: 'Ch.3 個人特質', units: [
    { u: 11, name: '外表 Appearance', icon: '🪞' },
    { u: 12, name: '個性 ① Personalities 1 (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 13, name: '個性 ② Personalities 2', icon: '💎' },
    { u: 14, name: '個性 ③ Personalities 3', icon: '🦁' },
    { u: 15, name: '心情 Moods', icon: '🌈' },
    { u: 16, name: '能力 Abilities', icon: '⚡' },
    { u: 17, name: '狀態 States', icon: '🩺' },
    { u: 18, name: '心智類動詞 Mind Verbs (+中Boss)', icon: '👹', isMidBoss: true }
  ]},
  { ch: 4, title: 'Ch.4 身體與健康', units: [
    { u: 19, name: '臉 The Face', icon: '😊' },
    { u: 20, name: '身體 The Body', icon: '💪' },
    { u: 21, name: '生理狀態 Physical States', icon: '😴' },
    { u: 22, name: '感官與情緒 Senses & Emotions', icon: '❤️' },
    { u: 23, name: '感冒與流感 Colds & Flu', icon: '🤒' },
    { u: 24, name: '其他疾病與傷害 (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 25, name: '減重 Losing Weight', icon: '🏃' }
  ]},
  { ch: 5, title: 'Ch.5 家庭', units: [
    { u: 26, name: '家庭成員 Family Members', icon: '👨‍👩‍👧‍👦' },
    { u: 27, name: '婚姻 Marriage', icon: '💍' },
    { u: 28, name: '親子 Parents & Children', icon: '🧸' }
  ]},
  { ch: 6, title: 'Ch.6 數字', units: [
    { u: 29, name: '數字 ① 基數 Cardinal Numbers 1', icon: '🔢' },
    { u: 30, name: '數字 ② 基數與序數 (+中Boss)', icon: '👹', isMidBoss: true }
  ]},
  { ch: 7, title: 'Ch.7 時間', units: [
    { u: 31, name: '一天 A Day', icon: '🌅' },
    { u: 32, name: '一週與日期 The Week & Dates', icon: '📅' },
    { u: 33, name: '月分與季節 Months & Seasons', icon: '🌸' },
    { u: 34, name: '過去、現在、未來', icon: '⏳' },
    { u: 35, name: '報時 Telling the Time', icon: '⏰' }
  ]},
  { ch: 8, title: 'Ch.8 金錢', units: [
    { u: 36, name: '不同錢幣 (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 37, name: '購買與銷售 Buying & Selling', icon: '🛍️' }
  ]},
  { ch: 9, title: 'Ch.9 飲食', units: [
    { u: 38, name: '水果 Fruit', icon: '🍓' },
    { u: 39, name: '蔬菜 Vegetables', icon: '🥕' },
    { u: 40, name: '肉與雞蛋 Meat & Eggs', icon: '🥩' },
    { u: 41, name: '中西式飲食 Western vs. Chinese', icon: '🍜' },
    { u: 42, name: '吃西餐 (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 43, name: '速食與點心 Fast Food & Snacks', icon: '🍔' },
    { u: 44, name: '調味與味道 Seasoning & Tastes', icon: '🧂' },
    { u: 45, name: '烹飪 Cooking', icon: '🍳' },
    { u: 46, name: '餐具 Tableware', icon: '🍴' }
  ]},
  { ch: 10, title: 'Ch.10 服裝與配件', units: [
    { u: 47, name: '衣服與鞋子 Clothes & Shoes', icon: '👕' },
    { u: 48, name: '服飾 Wear (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 49, name: '配件 Accessories', icon: '👜' },
    { u: 50, name: '關於衣服與配件', icon: '🧵' },
    { u: 51, name: '顏色 Colors', icon: '🎨' }
  ]},
  { ch: 11, title: 'Ch.11 運動、興趣與嗜好', units: [
    { u: 52, name: '運動 Sports', icon: '🏀' },
    { u: 53, name: '戶外活動 Outdoor Activities', icon: '⛺' },
    { u: 54, name: '旅行 Traveling (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 55, name: '嗜好 Hobbies', icon: '📷' },
    { u: 56, name: '音樂 Music', icon: '🎸' },
    { u: 57, name: '遊戲與玩具 Games & Toys', icon: '🎲' },
    { u: 58, name: '養狗 Raising a Dog', icon: '🐕' },
    { u: 59, name: '動作動詞 Action Verbs', icon: '🤸' }
  ]},
  { ch: 12, title: 'Ch.12 網路/資訊/衝突', units: [
    { u: 60, name: '獲取資訊 (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 61, name: '網際網路 The Internet', icon: '🌐' },
    { u: 62, name: '犯罪 Crime', icon: '🚨' },
    { u: 63, name: '戰爭 War', icon: '⚔️' }
  ]},
  { ch: 13, title: 'Ch.13 人際社交', units: [
    { u: 64, name: '社交生活 Social Life', icon: '🤝' },
    { u: 65, name: '喜歡或討厭某人', icon: '💬' },
    { u: 66, name: '好行為 vs. 壞行為 (+中Boss)', icon: '👹', isMidBoss: true }
  ]},
  { ch: 14, title: 'Ch.14 房屋與公寓', units: [
    { u: 67, name: '家 Home', icon: '🏠' },
    { u: 68, name: '客廳 The Living Room', icon: '🛋️' },
    { u: 69, name: '臥房與書房', icon: '🛏️' },
    { u: 70, name: '廚房與飯廳', icon: '🍽️' },
    { u: 71, name: '浴室和地下室', icon: '🛁' },
    { u: 72, name: '做家事 (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 73, name: '家事問題 Household Problems', icon: '🔧' }
  ]},
  { ch: 15, title: 'Ch.15 學校', units: [
    { u: 74, name: '教育 Education', icon: '🎓' },
    { u: 75, name: '上課 In Class', icon: '🏫' },
    { u: 76, name: '學校科目 Subjects', icon: '📐' },
    { u: 77, name: '上語言課 Language Course', icon: '🗣️' },
    { u: 78, name: '上數學課 (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 79, name: '準備考試 Preparing for a Test', icon: '📝' },
    { u: 80, name: '文具 Stationery', icon: '✏️' },
    { u: 81, name: '寫學期報告 Term Paper', icon: '📄' },
    { u: 82, name: '準備演講比賽 Speech Contest', icon: '🎤' }
  ]},
  { ch: 16, title: 'Ch.16 地方與地區', units: [
    { u: 83, name: '位置 Locations & Positions', icon: '📍' },
    { u: 84, name: '方向與移動 (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 85, name: '都市各處 ① Places in a City 1', icon: '🏙️' },
    { u: 86, name: '都市各處 ② Places in a City 2', icon: '🏥' },
    { u: 87, name: '遊樂場 At the Playground', icon: '🛝' },
    { u: 88, name: '老村莊 An Old Village', icon: '🏘️' },
    { u: 89, name: '世界 The World', icon: '🌍' },
    { u: 90, name: '美國 (+中Boss)', icon: '👹', isMidBoss: true }
  ]},
  { ch: 17, title: 'Ch.17 運輸', units: [
    { u: 91, name: '公共運輸 Public Transportation', icon: '🚄' },
    { u: 92, name: '其他交通工具', icon: '🚁' },
    { u: 93, name: '道路與設施 Ways & Facilities', icon: '🛣️' },
    { u: 94, name: '乘客與駕駛 Passengers & Drivers', icon: '🚌' },
    { u: 95, name: '交通事故 A Traffic Accident', icon: '🚑' }
  ]},
  { ch: 18, title: 'Ch.18 尺寸與測量', units: [
    { u: 96, name: '測量單位 (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 97, name: '尺寸、寬度與高度', icon: '📏' },
    { u: 98, name: '分量、深度與厚度', icon: '📊' },
    { u: 99, name: '形狀與標記 Shapes & Marks', icon: '🔷' },
    { u: 100, name: '量詞 Quantities', icon: '📦' }
  ]},
  { ch: 19, title: 'Ch.19 假期與節慶', units: [
    { u: 101, name: '中西節慶 Chinese vs. Western', icon: '🏮' },
    { u: 102, name: '萬聖節 (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 103, name: '舉辦派對 Have a Party', icon: '🎂' }
  ]},
  { ch: 20, title: 'Ch.20 天氣與自然', units: [
    { u: 104, name: '天氣 ① Weather 1', icon: '☀️' },
    { u: 105, name: '天氣 ② Weather 2', icon: '⛈️' },
    { u: 106, name: '地球與宇宙 Earth & Universe', icon: '🪐' },
    { u: 107, name: '大自然 ① Nature 1', icon: '🌊' },
    { u: 108, name: '大自然 ② (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 109, name: '汙染 Pollution', icon: '♻️' }
  ]},
  { ch: 21, title: 'Ch.21 動物與昆蟲', units: [
    { u: 110, name: '動物 ① Animals 1', icon: '🐶' },
    { u: 111, name: '動物 ② Animals 2', icon: '🦁' },
    { u: 112, name: '動物 ③ Animals 3', icon: '🐬' },
    { u: 113, name: '昆蟲與植物 Insects & Plants', icon: '🦋' }
  ]},
  { ch: 22, title: 'Ch.22 動作動詞', units: [
    { u: 114, name: '相反動作 ① (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 115, name: '相反動作 ② Opposite Actions 2', icon: '🔄' }
  ]},
  { ch: 23, title: 'Ch.23 其他形容詞', units: [
    { u: 116, name: '反義詞 ① Antonyms 1', icon: '⚖️' },
    { u: 117, name: '反義詞 ② Antonyms 2', icon: '🔀' }
  ]},
  { ch: 24, title: 'Ch.24 頻率/程度/關聯/狀態', units: [
    { u: 118, name: '頻率與可能性', icon: '📈' },
    { u: 119, name: '程度 Degree', icon: '🌡️' },
    { u: 120, name: '關聯 (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 121, name: '表達是否與狀態', icon: '✅' }
  ]},
  { ch: 25, title: 'Ch.25 動詞與助動詞', units: [
    { u: 122, name: 'Be 動詞與助動詞', icon: '🧩' },
    { u: 123, name: '情態助動詞 Modal Verbs', icon: '🔑' }
  ]},
  { ch: 26, title: 'Ch.26 疑問詞與感嘆詞', units: [
    { u: 124, name: '疑問詞與感嘆詞', icon: '❓' }
  ]},
  { ch: 27, title: 'Ch.27 虛詞 ①', units: [
    { u: 125, name: '冠詞與限定詞', icon: '📌' }
  ]},
  { ch: 28, title: 'Ch.28 虛詞 ②', units: [
    { u: 126, name: '代名詞 (+中Boss)', icon: '👹', isMidBoss: true },
    { u: 127, name: '不定代名詞 ①', icon: '👥' },
    { u: 128, name: '不定代名詞 ②', icon: '🔢' },
    { u: 129, name: '不定代名詞 ③', icon: '📊' }
  ]},
  { ch: 29, title: 'Ch.29 虛詞 ③', units: [
    { u: 130, name: '介系詞：地點', icon: '🗺️' },
    { u: 131, name: '介系詞：時間', icon: '⏱️' },
    { u: 132, name: '介系詞：移動與其他 (+中Boss)', icon: '👹', isMidBoss: true }
  ]},
  { ch: 30, title: 'Ch.30 虛詞 ④', units: [
    { u: 133, name: '連接詞 Conjunctions (國中最終試煉)', icon: '👑', isMidBoss: true }
  ]}
];

window.PICTURE_LISTENING_DB = [
  {
    id: 'cafe',
    title: '情境聽力 1：咖啡廳點餐',
    sentences: [
      'A barista is handing a cup of hot coffee to a smiling girl across the wooden counter.',
      'Two customers are sitting outside the cafe and reading newspapers in the rain.',
      'A baker is putting a large birthday cake into a cardboard box.'
    ],
    answerIndex: 0,
    explanation: '畫面中店員正隔著木製櫃檯將一杯熱咖啡遞給微笑的女孩，故選 (A)。'
  },
  {
    id: 'park',
    title: '情境聽力 2：公園騎腳踏車',
    sentences: [
      'A boy is walking his dog beside a crowded swimming pool.',
      'A cheerful teenager is riding a bicycle along a sunny path in the park.',
      'Several children are flying kites on top of a snowy mountain.'
    ],
    answerIndex: 1,
    explanation: '畫面中一位開朗的少年正沿著公園小徑騎腳踏車，故選 (B)。'
  },
  {
    id: 'station',
    title: '情境聽力 3：車站月台候車',
    sentences: [
      'A passenger with a suitcase is checking her wristwatch as a train approaches the platform.',
      'A taxi driver is loading heavy boxes into the trunk of a yellow car.',
      'An airplane is taking off from the runway above the ocean.'
    ],
    answerIndex: 0,
    explanation: '畫面中旅客手拉行李箱並抬手看手錶，遠方電車正駛進月台，故選 (A)。'
  }
];

window.getSituationalIllustrationHTML = function (sceneId) {
  if (sceneId === 'cafe') {
    return `
    <svg viewBox="0 0 640 360" class="w-full max-w-[640px] h-auto rounded-2xl border-4 border-amber-300 shadow-md mx-auto block bg-[#fffaf0]">
      <rect width="640" height="360" fill="#fff9eb" />
      <rect x="0" y="245" width="640" height="115" fill="#f5e6c8" />
      <rect x="405" y="34" width="195" height="175" rx="12" fill="#e0f2fe" stroke="#8c6d53" stroke-width="3" />
      <circle cx="465" cy="130" r="42" fill="#a7f3d0" />
      <circle cx="535" cy="118" r="48" fill="#6ee7b7" />
      <line x1="502" y1="34" x2="502" y2="209" stroke="#8c6d53" stroke-width="3" />
      <line x1="405" y1="122" x2="600" y2="122" stroke="#8c6d53" stroke-width="2.5" />

      <rect x="30" y="36" width="90" height="110" rx="8" fill="#4d7c6f" stroke="#8c6d53" stroke-width="3.5" />
      <path d="M46 58 H102 M46 76 H90 M46 94 H98 M46 112 H82" stroke="#fef3c7" stroke-width="3" stroke-linecap="round" />

      <rect x="275" y="168" width="95" height="72" rx="10" fill="#e0f2fe" fill-opacity="0.65" stroke="#8c6d53" stroke-width="2.5" />
      <line x1="275" y1="204" x2="370" y2="204" stroke="#8c6d53" stroke-width="2" />
      <ellipse cx="304" cy="194" rx="15" ry="8" fill="#f59e0b" stroke="#78350f" stroke-width="1.8" />
      <ellipse cx="342" cy="194" rx="15" ry="8" fill="#d97706" stroke="#78350f" stroke-width="1.8" />
      <ellipse cx="304" cy="230" rx="14" ry="7" fill="#fbbf24" stroke="#78350f" stroke-width="1.8" />
      <ellipse cx="342" cy="230" rx="14" ry="7" fill="#f59e0b" stroke="#78350f" stroke-width="1.8" />

      <g stroke="#6b4f3a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M138 240 C138 192 155 174 185 174 C212 174 226 192 228 240 Z" fill="#ffffff" />
        <path d="M156 186 L208 186 L214 240 L150 240 Z" fill="#a87c56" />
        <circle cx="183" cy="134" r="30" fill="#ffe4c4" />
        <path d="M153 130 C153 102 178 94 202 102 C214 108 214 124 210 132 C198 118 172 118 153 130 Z" fill="#5c4033" />
        <circle cx="195" cy="132" r="3" fill="#4a3525" stroke="none" />
        <circle cx="201" cy="140" r="5.5" fill="#fda4af" opacity="0.65" stroke="none" />
        <path d="M186 146 Q194 154 202 146" fill="none" stroke-width="2.2" />
        <path d="M206 190 Q238 206 270 206" fill="none" stroke="#ffffff" stroke-width="15" />
        <path d="M206 190 Q238 206 270 206" fill="none" stroke="#6b4f3a" stroke-width="2.2" />
        <circle cx="274" cy="206" r="7" fill="#ffe4c4" />
      </g>

      <rect x="20" y="240" width="385" height="16" rx="6" fill="#f3d5b5" stroke="#6b4f3a" stroke-width="2.5" />
      <rect x="28" y="256" width="369" height="104" fill="#d49a6a" stroke="#6b4f3a" stroke-width="2.5" />

      <g stroke="#6b4f3a" stroke-width="2">
        <ellipse cx="290" cy="212" rx="19" ry="5" fill="#ffffff" />
        <path d="M278 193 H302 L299 210 H281 Z" fill="#ffffff" />
        <path d="M302 197 C308 197 308 206 301 206" fill="none" />
        <path d="M285 185 Q282 177 287 170 M295 185 Q298 177 293 170" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round" />
      </g>

      <g stroke="#6b4f3a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M478 122 C498 118 506 140 494 160 C484 154 480 140 478 122 Z" fill="#6b442a" />
        <circle cx="452" cy="138" r="28" fill="#ffe4c4" />
        <path d="M424 134 C426 106 452 98 474 110 C482 118 482 132 478 138 C464 122 446 120 424 134 Z" fill="#6b442a" />
        <circle cx="439" cy="136" r="3" fill="#4a3525" stroke="none" />
        <circle cx="433" cy="144" r="5.5" fill="#fda4af" opacity="0.7" stroke="none" />
        <path d="M433 149 Q441 157 449 149" fill="none" stroke-width="2.2" />
        <path d="M424 176 C424 176 474 176 480 200 L484 282 L422 282 Z" fill="#bae6fd" />
        <path d="M428 282 H478 V358 H456 V314 H450 V358 H428 Z" fill="#60a5fa" />
        <path d="M432 198 Q370 212 310 210" fill="none" stroke="#bae6fd" stroke-width="14" />
        <path d="M432 198 Q370 212 310 210" fill="none" stroke="#6b4f3a" stroke-width="2.2" />
        <circle cx="306" cy="210" r="6.5" fill="#ffe4c4" />
      </g>
    </svg>`;
  }

  if (sceneId === 'park') {
    return `
    <svg viewBox="0 0 640 360" class="w-full max-w-[640px] h-auto rounded-2xl border-4 border-emerald-300 shadow-md mx-auto block bg-[#e0f2fe]">
      <rect width="640" height="225" fill="#bae6fd" />
      <g fill="#ffffff">
        <circle cx="115" cy="64" r="24" /><circle cx="144" cy="58" r="30" /><circle cx="174" cy="66" r="22" />
        <circle cx="495" cy="56" r="22" /><circle cx="524" cy="50" r="28" /><circle cx="552" cy="60" r="20" />
      </g>
      <path d="M0 200 Q320 175 640 195 V360 H0 Z" fill="#86efac" />
      <g stroke="#4d7c5b" stroke-width="2.2">
        <rect x="72" y="175" width="16" height="45" fill="#a87c56" />
        <circle cx="80" cy="145" r="44" fill="#4ade80" />
        <rect x="552" y="170" width="16" height="48" fill="#a87c56" />
        <circle cx="560" cy="140" r="46" fill="#34d399" />
      </g>
      <path d="M0 320 Q260 275 640 265 V325 Q260 340 0 360 Z" fill="#fef3c7" stroke="#d6c7a9" stroke-width="2" />
      <g stroke="#5c4033" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="248" cy="285" r="36" fill="#ffffff" fill-opacity="0.4" stroke="#475569" stroke-width="5" />
        <circle cx="386" cy="285" r="36" fill="#ffffff" fill-opacity="0.4" stroke="#475569" stroke-width="5" />
        <path d="M248 285 L296 234 L356 234 L312 285 Z" fill="none" stroke="#0ea5e9" stroke-width="5" />
        <path d="M356 234 L386 285 M356 234 L352 212 H370" fill="none" stroke="#475569" stroke-width="4" />
        <path d="M294 214 L314 252 L308 285" fill="none" stroke="#3b82f6" stroke-width="13" />
        <path d="M290 162 C308 162 322 180 318 214 L284 214 Z" fill="#fde047" />
        <path d="M312 178 L354 212" fill="none" stroke="#ffe4c4" stroke-width="10" />
        <path d="M312 178 L354 212" fill="none" stroke="#5c4033" stroke-width="2.2" />
        <circle cx="308" cy="134" r="26" fill="#ffe4c4" />
        <path d="M282 130 C284 104 308 98 328 110 C334 116 334 128 330 132 C318 118 300 118 282 130 Z" fill="#4a3525" />
        <circle cx="320" cy="132" r="3" fill="#291d15" stroke="none" />
        <circle cx="325" cy="140" r="5" fill="#fda4af" opacity="0.7" stroke="none" />
        <path d="M312 145 Q320 153 328 145" fill="none" stroke-width="2.2" />
      </g>
    </svg>`;
  }

  return `
  <svg viewBox="0 0 640 360" class="w-full max-w-[640px] h-auto rounded-2xl border-4 border-sky-300 shadow-md mx-auto block bg-[#e0f2fe]">
    <rect width="640" height="220" fill="#bae6fd" />
    <path d="M0 190 Q150 165 320 190 T640 180 V220 H0 Z" fill="#86efac" />
    <polygon points="0,220 350,220 230,360 0,360" fill="#cbd5e1" />
    <line x1="85" y1="220" x2="15" y2="360" stroke="#64748b" stroke-width="4" />
    <line x1="185" y1="220" x2="135" y2="360" stroke="#64748b" stroke-width="4" />
    <g stroke="#475569" stroke-width="2.5">
      <rect x="210" y="138" width="102" height="86" rx="16" fill="#ffffff" />
      <rect x="210" y="182" width="102" height="18" fill="#38bdf8" />
      <rect x="224" y="150" width="32" height="24" rx="5" fill="#e0f2fe" />
      <rect x="266" y="150" width="32" height="24" rx="5" fill="#e0f2fe" />
      <circle cx="232" cy="210" r="6" fill="#fde047" />
      <circle cx="290" cy="210" r="6" fill="#fde047" />
    </g>
    <polygon points="340,220 640,220 640,360 225,360" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5" />
    <polygon points="355,220 374,220 268,360 246,360" fill="#facc15" />
    <g stroke="#5c4033" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
      <rect x="468" y="242" width="44" height="64" rx="8" fill="#64748b" />
      <line x1="470" y1="242" x2="452" y2="204" stroke="#334155" stroke-width="3.5" />
      <circle cx="476" cy="310" r="5.5" fill="#1e293b" />
      <circle cx="504" cy="310" r="5.5" fill="#1e293b" />
      <path d="M418 245 V308 M442 245 V308" stroke="#3b82f6" stroke-width="11" />
      <path d="M408 164 C408 152 448 152 452 168 L456 248 L404 248 Z" fill="#fcd34d" />
      <path d="M412 174 L382 166 L402 154" fill="none" stroke="#fcd34d" stroke-width="10" />
      <rect x="396" y="149" width="10" height="7" rx="2" fill="#1e293b" />
      <circle cx="428" cy="130" r="24" fill="#ffe4c4" />
      <path d="M404 126 C406 102 430 96 448 108 C456 116 456 144 450 156 C442 132 430 118 404 126 Z" fill="#5c4033" />
      <circle cx="416" cy="130" r="3" fill="#291d15" stroke="none" />
      <circle cx="412" cy="138" r="5" fill="#fda4af" opacity="0.65" stroke="none" />
      <path d="M412 143 Q418 148 424 143" fill="none" stroke-width="2" />
    </g>
  </svg>`;
};