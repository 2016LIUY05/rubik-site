// ============================================================
//  方塊圖鑑資料
//  新增方塊：複製一筆，改 name / difficulty / prerequisite /
//            description / color / image 即可
//  - difficulty：入門 / 進階 / 高階
//  - image：照片路徑（照片放在 public/images/cubes/）
//  - lesson：有對應教學就填教學網址代號
//  - 排列順序 = 這份清單的順序
// ============================================================

export const cubes = [
  // ===== 入門 =====
  { name: '三階', difficulty: '入門', prerequisite: '無', description: '最經典的魔術方塊。', color: '#ff5a1f', image: '/images/cubes/3x3.png?v=3', lesson: '' },
  { name: '二階', difficulty: '入門', prerequisite: '建議先熟練3x3', description: '三階去掉邊塊跟中心塊就會變成二階。會3x3就會2x2了。', color: '#0051ba', image: '/images/cubes/2x2.png?v=3', lesson: '' },
  { name: '斜轉 Skewb', difficulty: '入門', prerequisite: '無', description: '人如其名，要斜斜的轉，一開始會很不習慣。', color: '#7c3aed', image: '/images/cubes/skewb.png?v=3', lesson: 'skewb-beginner-step1' },
  { name: '金字塔', difficulty: '入門', prerequisite: '無', description: '別名尖尖或是三角形。', color: '#e8b400', image: '/images/cubes/pyraminx.png?v=3', lesson: '' },
  { name: '寶寶金字塔', difficulty: '入門', prerequisite: '無', description: '普通金字塔的簡化版本', color: '#f59e0b', image: '/images/cubes/baby-pyraminx.png?v=3', lesson: '' },
  { name: '圓角金字塔', difficulty: '入門', prerequisite: '建議先熟練金字塔', description: '只有兩種顏色的金字塔變體魔方', color: '#d97706', image: '/images/cubes/rounded-pyraminx.png?v=3', lesson: '' },
  { name: '楓葉', difficulty: '入門', prerequisite: '無', description: '隨便亂轉可能就不小心轉回來了', color: '#dc2626', image: '/images/cubes/maple-leaf.png?v=3', lesson: '' },
  { name: '空心引力金字塔', difficulty: '入門', prerequisite: '建議先熟練金字塔', description: '空心設計的金字塔變體', color: '#9f1239', image: '/images/cubes/hollow-pyraminx.png?v=3', lesson: '' },
  { name: '2x2x3', difficulty: '入門', prerequisite: '無', description: '2x2多一層', color: '#2563eb', image: '/images/cubes/2x2x3.png?v=3', lesson: '' },
  { name: '3x3x2', difficulty: '入門', prerequisite: '無', description: '3x3少一層', color: '#1d4ed8', image: '/images/cubes/3x3x2.png?v=3', lesson: '' },
  { name: '魔錶 Clock', difficulty: '入門', prerequisite: '無', description: '長得不像魔方，但它曾經是魔方比賽的項目之一。', color: '#0891b2', image: '/images/cubes/clock.png?v=3', lesson: '' },
  { name: 'X魔方', difficulty: '入門', prerequisite: '無', description: '', color: '#111827', image: '/images/cubes/x-cube.png?v=3', lesson: '' },
  { name: '魔中魔三角魔塔', difficulty: '入門', prerequisite: '建議先熟練金字塔', description: '魔中魔結構', color: '#4c1d95', image: '/images/cubes/magic-tower.png?v=3', lesson: '' },
  { name: '圓盤金字塔', difficulty: '入門', prerequisite: '建議先熟練金字塔', description: '', color: '#a21caf', image: '/images/cubes/disc-pyraminx.png?v=3', lesson: '' },

  // ===== 進階 =====
  { name: '四階', difficulty: '進階', prerequisite: '建議先熟練3x3', description: '解法簡單來講就是把四階變成三階，但是會多出兩個三階不會遇到的特殊情況。', color: '#009e60', image: '/images/cubes/4x4.png?v=3', lesson: '4x4-parity-pn' },
  { name: '五階', difficulty: '進階', prerequisite: '建議先熟練3x3、4x4', description: '跟四階相比，有更多的步驟要做，需要更多耐心。', color: '#c41e3a', image: '/images/cubes/5x5.png?v=3', lesson: '' },
  { name: '三階鏡面', difficulty: '進階', prerequisite: '建議先熟練3x3', description: '用形狀取代顏色，考驗空間感。', color: '#475569', image: '/images/cubes/3x3-mirror.png?v=3', lesson: '' },
  { name: '二階金字塔', difficulty: '進階', prerequisite: '建議先熟練2x2', description: '二階版本的金字塔，雖然解法跟2x2一樣，但是會變形所以增加了難度。', color: '#ca8a04', image: '/images/cubes/2x2-pyraminx.png?v=3', lesson: '' },
  { name: '三葉草', difficulty: '進階', prerequisite: '建議先熟練金字塔、3x3', description: '可以用金字塔或是三階的概念去解。', color: '#16a34a', image: '/images/cubes/clover.png?v=3', lesson: '' },
  { name: '星星三階', difficulty: '進階', prerequisite: '建議先熟練3x3', description: '星星造型的 3x3 變體，變形的很誇張，有點難度喔！', color: '#0891b2', image: '/images/cubes/star-3x3.png?v=3', lesson: '' },
  { name: '二階魔粽', difficulty: '進階', prerequisite: '建議先熟練3x3', description: '粽子造型的二階變體。', color: '#92400e', image: '/images/cubes/2x2-mastermorphix.png?v=3', lesson: '' },
  { name: '三面體三階', difficulty: '進階', prerequisite: '建議先熟練3x3', description: '三面體造型的3x3，只有3個顏色。', color: '#0d9488', image: '/images/cubes/3x3-trihedron.png?v=3', lesson: '' },
  { name: '五軸二階', difficulty: '進階', prerequisite: '無', description: '', color: '#4338ca', image: '/images/cubes/5-axis-2x2.png?v=3', lesson: '' },
  { name: '圓方二階', difficulty: '進階', prerequisite: '建議先熟練2x2', description: '造型二階。', color: '#6d28d9', image: '/images/cubes/round-2x2.png?v=3', lesson: '' },
  { name: '花瓣金字塔', difficulty: '進階', prerequisite: '建議先熟練金字塔', description: '', color: '#be185d', image: '/images/cubes/petal-pyraminx.png?v=3', lesson: '' },
  { name: '風火輪三階', difficulty: '進階', prerequisite: '建議先熟練3x3', description: '3x3變體。', color: '#ea580c', image: '/images/cubes/windmill-3x3.png?v=3', lesson: '' },
  { name: '蘋果三階', difficulty: '進階', prerequisite: '建議先熟練3x3', description: '蘋果造型的3x3。', color: '#b91c1c', image: '/images/cubes/apple-3x3.png?v=3', lesson: '' },
  { name: '費雪三階', difficulty: '進階', prerequisite: '建議先熟練3x3', description: '3x3變體。', color: '#4b5563', image: '/images/cubes/fisher-3x3.png?v=3', lesson: '' },
  { name: '二階五魔方', difficulty: '進階', prerequisite: '建議先熟練3x3、2x2', description: '二階版本的五魔方。', color: '#0f766e', image: '/images/cubes/2x2-megaminx.png?v=3', lesson: '' },
  { name: '三階五魔方', difficulty: '進階', prerequisite: '建議先熟練3x3', description: '', color: '#059669', image: '/images/cubes/3x3-megaminx.png?v=3', lesson: '' },
  { name: '藍藍二階五魔方', difficulty: '進階', prerequisite: '建議先熟練3x3、2x2', description: '', color: '#0284c7', image: '/images/cubes/blue-2x2-megaminx.png?v=3', lesson: '' },
  { name: '轉角三階五魔方', difficulty: '進階', prerequisite: '建議先熟練八葉花', description: '其實這顆的解法跟三階五魔方沒有任何關係。', color: '#14532d', image: '/images/cubes/corner-3x3-megaminx.png?v=3', lesson: '' },
  { name: '四階金字塔', difficulty: '進階', prerequisite: '建議先熟練金字塔', description: '四階版本的金字塔', color: '#a16207', image: '/images/cubes/4x4-pyraminx.png?v=3', lesson: '' },
  { name: '魔柱3.0', difficulty: '進階', prerequisite: '建議先熟練3x3', description: '', color: '#312e81', image: '/images/cubes/magic-column-3.png?v=3', lesson: '' },
  { name: '圓柱魔方', difficulty: '進階', prerequisite: '無', description: '跟八葉花的解法一樣。', color: '#7e22ce', image: '/images/cubes/cylinder.png?v=3', lesson: '' },

  // ===== 高階 =====
  { name: '四階五魔方', difficulty: '高階', prerequisite: '建議先熟練四階、三階五魔方', description: '四階版本的五魔方，難度較高。', color: '#065f46', image: '/images/cubes/4x4-megaminx.png?v=3', lesson: '' },
  { name: 'FTO', difficulty: '高階', prerequisite: '建議先熟練3x3、4x4', description: 'Face-Turning Octahedron，八面體面轉方塊。', color: '#1e3a8a', image: '/images/cubes/fto.png?v=3', lesson: '' },
  { name: 'Square-1', difficulty: '高階', prerequisite: '建議先熟練3x3', description: '公式很多', color: '#db2777', image: '/images/cubes/square-1.png?v=3', lesson: '' },
  { name: '扭曲斜轉', difficulty: '高階', prerequisite: '建議先熟練斜轉', description: '扭曲版本的斜轉。', color: '#6b21a8', image: '/images/cubes/twisty-skewb.png?v=3', lesson: '' },
  { name: '魔盒', difficulty: '高階', prerequisite: '建議先熟練斜轉', description: '斜轉變體。', color: '#1f2937', image: '/images/cubes/magic-box.png?v=3', lesson: '' },
  { name: '四階鏡面', difficulty: '高階', prerequisite: '建議先熟練3x3、三階鏡面', description: '', color: '#64748b', image: '/images/cubes/4x4-mirror.png?v=3', lesson: '' },
  { name: '五階鏡面', difficulty: '高階', prerequisite: '建議先熟練3~5階、三階鏡面', description: '', color: '#94a3b8', image: '/images/cubes/5x5-mirror.png?v=3', lesson: '' },
  { name: '三階魔粽', difficulty: '高階', prerequisite: '建議先熟練3x3', description: '粽子造型的三階變體。', color: '#7c2d12', image: '/images/cubes/3x3-mastermorphix.png?v=3', lesson: '' },
];
