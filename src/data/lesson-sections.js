// ============================================================
//  免費教學的兩套分類（可並存）
//  1) WCA 比賽項目：方塊 → 難度 → 系列
//  2) 其他方塊：家族 → 方塊 → 系列
//  系列名稱要和影片 frontmatter 的 series 完全一致
// ============================================================

const levels = [
  { level: '入門', series: [] },
  { level: '進階', series: [] },
  { level: '高級', series: [] },
];

const emptyLevels = () => levels.map((l) => ({ ...l, series: [...l.series] }));

export const wcaLessons = [
  { cube: '3x3', levels: emptyLevels() },
  { cube: '2x2', levels: emptyLevels() },
  {
    cube: '4x4',
    levels: [
      { level: '入門', series: [] },
      { level: '進階', series: [] },
      { level: '高級', series: ['PLL Parity公式集'] },
    ],
  },
  { cube: '5x5', levels: emptyLevels() },
  { cube: '金字塔', levels: emptyLevels() },
  {
    cube: '斜轉',
    levels: [
      { level: '入門', series: ['斜轉入門'] },
      { level: '進階', series: [] },
      { level: '高級', series: ['第一層', 'NS公式集'] },
    ],
  },
  { cube: '五魔方', levels: emptyLevels() },
  { cube: '魔錶', levels: emptyLevels() },
  { cube: 'Square-1', levels: emptyLevels() },
  { cube: '3x3 單手', levels: emptyLevels() },
  { cube: '3x3 盲解', levels: emptyLevels() },
  { cube: 'FTO', levels: emptyLevels() },
];

export const otherFamilies = [
  {
    family: '金字塔家族',
    cubes: [
      { cube: '寶貝金字塔', series: [] },
      { cube: '圓角金字塔', series: [] },
      { cube: '花瓣金字塔', series: [] },
      { cube: '圓盤金字塔', series: [] },
      { cube: '空心引力金字塔', series: [] },
      { cube: '四階金字塔', series: [] },
      { cube: '魔中魔三角魔塔', series: [] },
      { cube: '三葉草', series: [] },
    ],
  },
  {
    family: '斜轉家族',
    cubes: [
      { cube: '扭曲斜轉', series: [] },
      { cube: '魔盒', series: [] },
    ],
  },
  {
    family: '二階變體',
    cubes: [
      { cube: '二階金字塔', series: [] },
      { cube: '二階魔粽', series: [] },
      { cube: '圓方二階', series: [] },
    ],
  },
  {
    family: '三階變體',
    cubes: [
      { cube: '三階魔粽', series: [] },
      { cube: '三面體三階', series: [] },
      { cube: '星星三階', series: [] },
      { cube: '蘋果三階', series: [] },
      { cube: '費雪三階', series: [] },
      { cube: '風火輪三階', series: [] },
      { cube: '魔柱3.0', series: [] },
    ],
  },
  {
    family: '長方體',
    cubes: [
      { cube: '2x2x3', series: [] },
      { cube: '3x3x2', series: [] },
    ],
  },
  {
    family: '鏡面家族',
    cubes: [
      { cube: '三階鏡面', series: [] },
      { cube: '四階鏡面', series: [] },
      { cube: '五階鏡面', series: [] },
    ],
  },
  {
    family: '五魔方家族',
    cubes: [
      { cube: '二階五魔方', series: [] },
      { cube: '三階五魔方', series: [] },
      { cube: '四階五魔方', series: [] },
      { cube: '藍藍二階五魔方', series: [] },
      { cube: '轉角三階五魔方', series: [] },
    ],
  },
  {
    family: '暫無分類',
    cubes: [
      { cube: '楓葉', series: [] },
      { cube: 'X魔方', series: [] },
      { cube: '五軸二階', series: [] },
      { cube: '圓柱魔方', series: [] },
    ],
  },
];
