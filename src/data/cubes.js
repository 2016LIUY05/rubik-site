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
  { name: '三階', difficulty: '入門', prerequisite: '無，最適合第一顆', description: '最經典的魔術方塊，所有速解的基礎。', color: '#ff5a1f', image: '/images/cubes/3x3.png?v=2', lesson: '' },
  { name: '二階', difficulty: '入門', prerequisite: '建議先會 3x3', description: '只有 8 個角塊，步驟少、好上手。', color: '#0051ba', image: '/images/cubes/2x2.png?v=2', lesson: '' },
  { name: '斜轉 Skewb', difficulty: '入門', prerequisite: '無，可直接學', description: '以 8 個角塊為核心，很多小朋友的第一顆異形方塊。', color: '#7c3aed', image: '/images/cubes/skewb.png?v=2', lesson: 'skewb-beginner-step1' },
  { name: '金字塔', difficulty: '入門', prerequisite: '無，很適合新手', description: '四面體造型，解法直覺。', color: '#e8b400', image: '/images/cubes/pyraminx.png?v=2', lesson: '' },
  { name: '二階金字塔', difficulty: '入門', prerequisite: '建議先會金字塔', description: '二階版本的金字塔，入門友善。', color: '#ca8a04', image: '/images/cubes/2x2-pyraminx.png?v=2', lesson: '' },
  { name: '寶寶金字塔', difficulty: '入門', prerequisite: '無', description: '小型金字塔，適合親子與新手。', color: '#f59e0b', image: '/images/cubes/baby-pyraminx.png?v=2', lesson: '' },
  { name: '圓角金字塔', difficulty: '入門', prerequisite: '建議先會金字塔', description: '圓角設計、手感滑順的金字塔。', color: '#d97706', image: '/images/cubes/rounded-pyraminx.png?v=2', lesson: '' },
  { name: '三葉草', difficulty: '入門', prerequisite: '無', description: '三葉草造型的異形方塊，直覺好上手。', color: '#16a34a', image: '/images/cubes/clover.png?v=2', lesson: '' },
  { name: '楓葉', difficulty: '入門', prerequisite: '無', description: '楓葉造型，直覺但需要觀察。', color: '#dc2626', image: '/images/cubes/maple-leaf.png?v=2', lesson: '' },
  { name: '星星三階', difficulty: '入門', prerequisite: '建議先會 3x3', description: '星星造型的 3x3 變體。', color: '#0891b2', image: '/images/cubes/star-3x3.png?v=2', lesson: '' },

  // ===== 進階 =====
  { name: '四階', difficulty: '進階', prerequisite: '建議先會 3x3', description: '多了中心塊與邊塊，會遇到四階才有的 Parity。', color: '#009e60', image: '/images/cubes/4x4.png?v=2', lesson: '4x4-parity-pn' },
  { name: '五階', difficulty: '進階', prerequisite: '建議先會 4x4', description: '進階的高階方塊，需要更多耐心。', color: '#c41e3a', image: '/images/cubes/5x5.png?v=2', lesson: '' },
  { name: '三階鏡面', difficulty: '進階', prerequisite: '建議先會 3x3', description: '用形狀取代顏色，考驗空間感。', color: '#475569', image: '/images/cubes/3x3-mirror.png?v=2', lesson: '' },
  { name: '四階鏡面', difficulty: '進階', prerequisite: '建議先會 3x3', description: '鏡面四階，難度更高。', color: '#64748b', image: '/images/cubes/4x4-mirror.png?v=2', lesson: '' },
  { name: '五階鏡面', difficulty: '進階', prerequisite: '建議先會 4x4', description: '鏡面五階，挑戰空間感與耐心。', color: '#94a3b8', image: '/images/cubes/5x5-mirror.png?v=2', lesson: '' },
  { name: '三階魔粽', difficulty: '進階', prerequisite: '建議先會 3x3', description: '粽子造型的 3x3 變體。', color: '#7c2d12', image: '/images/cubes/3x3-mastermorphix.png?v=2', lesson: '' },
  { name: '二階魔粽', difficulty: '進階', prerequisite: '建議先會 3x3', description: '粽子造型的二階變體。', color: '#92400e', image: '/images/cubes/2x2-mastermorphix.png?v=2', lesson: '' },
  { name: '三面體三階', difficulty: '進階', prerequisite: '建議先會 3x3', description: '三面體造型的 3x3。', color: '#0d9488', image: '/images/cubes/3x3-trihedron.png?v=2', lesson: '' },
  { name: '2x2x3', difficulty: '進階', prerequisite: '建議先會 3x3', description: '長方體造型的 2x2x3。', color: '#2563eb', image: '/images/cubes/2x2x3.png?v=2', lesson: '' },
  { name: '3x3x2', difficulty: '進階', prerequisite: '建議先會 3x3', description: '長方體造型的 3x3x2。', color: '#1d4ed8', image: '/images/cubes/3x3x2.png?v=2', lesson: '' },
  { name: '五軸二階', difficulty: '進階', prerequisite: '建議先會 3x3', description: '五軸結構的二階變體。', color: '#4338ca', image: '/images/cubes/5-axis-2x2.png?v=2', lesson: '' },
  { name: '圓方二階', difficulty: '進階', prerequisite: '建議先會 3x3', description: '圓方造型的二階。', color: '#6d28d9', image: '/images/cubes/round-2x2.png?v=2', lesson: '' },
  { name: '圓柱魔方', difficulty: '進階', prerequisite: '建議先會 3x3', description: '圓柱造型的魔方。', color: '#7e22ce', image: '/images/cubes/cylinder.png?v=2', lesson: '' },
  { name: '圓盤金字塔', difficulty: '進階', prerequisite: '建議先會金字塔', description: '圓盤造型的金字塔。', color: '#a21caf', image: '/images/cubes/disc-pyraminx.png?v=2', lesson: '' },
  { name: '花瓣金字塔', difficulty: '進階', prerequisite: '建議先會金字塔', description: '花瓣造型的金字塔。', color: '#be185d', image: '/images/cubes/petal-pyraminx.png?v=2', lesson: '' },
  { name: '空心引力金字塔', difficulty: '進階', prerequisite: '建議先會金字塔', description: '空心設計，挑戰手感與觀察。', color: '#9f1239', image: '/images/cubes/hollow-pyraminx.png?v=2', lesson: '' },
  { name: '風火輪三階', difficulty: '進階', prerequisite: '建議先會 3x3', description: '風火輪造型的 3x3。', color: '#ea580c', image: '/images/cubes/windmill-3x3.png?v=2', lesson: '' },
  { name: '蘋果三階', difficulty: '進階', prerequisite: '建議先會 3x3', description: '蘋果造型的 3x3。', color: '#b91c1c', image: '/images/cubes/apple-3x3.png?v=2', lesson: '' },
  { name: '費雪三階', difficulty: '進階', prerequisite: '建議先會 3x3', description: '費雪（Fisher）造型的 3x3。', color: '#4b5563', image: '/images/cubes/fisher-3x3.png?v=2', lesson: '' },
  { name: '魔錶 Clock', difficulty: '進階', prerequisite: '需要理解刻度與指針邏輯', description: '不是轉方塊，而是撥動指針，很特別的 WCA 項目。', color: '#0891b2', image: '/images/cubes/clock.png?v=2', lesson: '' },
  { name: '二階五魔方', difficulty: '進階', prerequisite: '建議先會 3x3', description: '二階版本的五魔方。', color: '#0f766e', image: '/images/cubes/2x2-megaminx.png?v=2', lesson: '' },
  { name: '三階五魔方', difficulty: '進階', prerequisite: '建議先會 3x3', description: '三階版本的五魔方，十二面體。', color: '#059669', image: '/images/cubes/3x3-megaminx.png?v=2', lesson: '' },
  { name: '藍藍二階五魔方', difficulty: '進階', prerequisite: '建議先會 3x3', description: '藍色配色的二階五魔方。', color: '#0284c7', image: '/images/cubes/blue-2x2-megaminx.png?v=2', lesson: '' },

  // ===== 高階 =====
  { name: '四階五魔方', difficulty: '高階', prerequisite: '建議先會五魔方', description: '四階版本的五魔方，難度較高。', color: '#065f46', image: '/images/cubes/4x4-megaminx.png?v=2', lesson: '' },
  { name: '轉角三階五魔方', difficulty: '高階', prerequisite: '建議先會五魔方', description: '轉角結構的三階五魔方。', color: '#14532d', image: '/images/cubes/corner-3x3-megaminx.png?v=2', lesson: '' },
  { name: 'FTO', difficulty: '高階', prerequisite: '建議先會 3x3', description: 'Face-Turning Octahedron，八面體轉面方塊。', color: '#1e3a8a', image: '/images/cubes/fto.png?v=2', lesson: '' },
  { name: 'Square-1', difficulty: '高階', prerequisite: '建議先會 3x3', description: '會變形的方形方塊，需要理解切割與角度。', color: '#db2777', image: '/images/cubes/square-1.png?v=2', lesson: '' },
  { name: '扭曲斜轉', difficulty: '高階', prerequisite: '建議先會斜轉', description: '扭曲版本的斜轉。', color: '#6b21a8', image: '/images/cubes/twisty-skewb.png?v=2', lesson: '' },
  { name: 'X魔方', difficulty: '高階', prerequisite: '建議先會 3x3', description: 'X 造型的異形方塊。', color: '#111827', image: '/images/cubes/x-cube.png?v=2', lesson: '' },
  { name: '四階金字塔', difficulty: '高階', prerequisite: '建議先會金字塔', description: '四階版本的金字塔，難度較高。', color: '#a16207', image: '/images/cubes/4x4-pyraminx.png?v=2', lesson: '' },
  { name: '魔中魔三角魔塔', difficulty: '高階', prerequisite: '建議先會 3x3', description: '魔中魔結構的三角魔塔。', color: '#4c1d95', image: '/images/cubes/magic-tower.png?v=2', lesson: '' },
  { name: '魔柱3.0', difficulty: '高階', prerequisite: '建議先會 3x3', description: '柱狀造型的異形方塊。', color: '#312e81', image: '/images/cubes/magic-column-3.png?v=2', lesson: '' },
  { name: '魔盒', difficulty: '高階', prerequisite: '建議先會 3x3', description: '盒狀造型的異形方塊。', color: '#1f2937', image: '/images/cubes/magic-box.png?v=2', lesson: '' },
];
