// ============================================================
//  方塊圖鑑資料
//  新增方塊：複製一筆，改 name / difficulty / prerequisite /
//            description / color 即可
//  - difficulty：入門 / 進階 / 高階
//  - color：卡片主題色（十六進位色碼）
//  - image：有照片就填 '/images/cubes/檔名.png'
//            （把圖片放到 public/images/cubes/ 資料夾）
//  - lesson：有對應教學就填教學網址代號（例如 'skewb-beginner-step1'）
//  - 排列順序 = 這份清單的順序
// ============================================================

export const cubes = [
  {
    name: '3x3 魔術方塊',
    difficulty: '入門',
    prerequisite: '無，最適合當第一顆',
    description: '最經典的魔術方塊，也是所有速解與其他方塊的基礎。',
    color: '#ff5a1f',
    image: '',
    lesson: '',
  },
  {
    name: '2x2 魔術方塊',
    difficulty: '入門',
    prerequisite: '建議先會 3x3',
    description: '只有 8 個角塊，步驟少、容易上手，很適合小朋友。',
    color: '#0051ba',
    image: '',
    lesson: '',
  },
  {
    name: '斜轉 Skewb',
    difficulty: '入門',
    prerequisite: '無，可直接學；會 3x3 更順',
    description: '以 8 個角塊為核心，結構單純，很多小朋友的第一顆異形方塊。',
    color: '#7c3aed',
    image: '',
    lesson: 'skewb-beginner-step1',
  },
  {
    name: '金字塔 Pyraminx',
    difficulty: '入門',
    prerequisite: '無，很適合新手',
    description: '四面體造型，解法直覺，是很多人第一個學會的異形方塊。',
    color: '#e8b400',
    image: '',
    lesson: '',
  },
  {
    name: '4x4 魔術方塊',
    difficulty: '進階',
    prerequisite: '建議先會 3x3',
    description: '多了中心塊與邊塊，會遇到四階才有的 Parity 特殊狀況。',
    color: '#009e60',
    image: '',
    lesson: '4x4-parity-pn',
  },
  {
    name: '5x5 魔術方塊',
    difficulty: '進階',
    prerequisite: '建議先會 4x4',
    description: '中心塊與邊塊更多，需要更穩定的組邊技巧與耐心。',
    color: '#c41e3a',
    image: '',
    lesson: '',
  },
  {
    name: '五魔方 Megaminx',
    difficulty: '進階',
    prerequisite: '建議先會 3x3',
    description: '十二面體，邏輯像放大的 3x3，但轉動次數多，需要耐心。',
    color: '#b45309',
    image: '',
    lesson: '',
  },
  {
    name: '魔錶 Clock',
    difficulty: '進階',
    prerequisite: '需要理解刻度與指針邏輯',
    description: '不是轉方塊，而是撥動指針，靠邏輯與記憶，很特別的 WCA 項目。',
    color: '#0891b2',
    image: '',
    lesson: '',
  },
  {
    name: 'Square-1',
    difficulty: '高階',
    prerequisite: '建議先會 3x3',
    description: '會變形的方形方塊，需要理解切割與角度，挑戰性高。',
    color: '#db2777',
    image: '',
    lesson: '',
  },
];
