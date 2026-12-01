// ============================================================
//  全站設定（重要！）
//  你的名字、社群、金流連結全部集中在這裡改。
//  改完存檔 → 重新部署（或本機重跑 dev）就生效。
// ============================================================

export const site = {
  // 正式上線後，改成你的網域，例如 "https://yourname.com"（結尾不要斜線）
  url: "https://rubik-site.netlify.app",

  // 你的名字 / 品牌名稱（顯示在標題、頁首、頁尾、SEO）
  name: "語芳",

  // 一句話介紹（首頁大標題）
  tagline: "台灣魔方選手，主攻斜轉速解",

  // 網站描述（給搜尋引擎看的，會出現在 Google 搜尋結果摘要）
  description:
    "台灣魔方選手語芳（WCA 3x3 平均 9.58 秒），主攻斜轉（Skewb）速解。分享比賽紀錄、心得與免費教學影片，提供到府魔方課程，也歡迎小額贊助。",

  // 聯絡信箱
  email: "vecube20126@gmail.com",

  // 社群連結（沒有的就留空字串 ""）
  social: {
    instagram: "https://www.instagram.com/littlepeppercan/",
    youtube: "https://www.youtube.com/@liuyufangevo",
    facebook: "https://www.facebook.com/cube.ve.7",
  },

  // WCA 官方選手頁（會顯示在「關於我」）
  wca: "https://www.worldcubeassociation.org/persons/2016LIUY05",

  // 課程報名連結（Google 表單網址，之後可換）
  courseSignupUrl: "https://forms.gle/你的表單",

  // 贊助連結（沒有的先留空字串 ""）
  donation: {
    koFi: "https://ko-fi.com/liuyufangevo",
    ecpay: "",
    linepay: "",
    jkopay: "",
    bank: "",
  },
};
