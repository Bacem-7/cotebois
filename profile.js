const PROFILE = {
  defaultLang: "fr",                      // "fr" | "ar" | "en"
  firstName: "Côté Bois",
  lastName:  "",
  title: {
    fr: "Menuiserie traditionnelle · Artisanat en bois",
    ar: "نجارة تقليدية · حرف الخشب",
    en: "Traditional carpentry · Wood crafts"
  },
  company: "",
  bio: {
    fr: "Menuiserie générale & décor. Spécialisés dans le mobilier et les articles artisanaux traditionnels en bois.",
    ar: "نجارة عامة وديكور. مختصون في الأثاث والمنتجات الحرفية التقليدية من الخشب.",
    en: "General carpentry & decor. Specialised in traditional wooden furniture and handcrafted items."
  },
  available: false,                       // mets true pour afficher le badge "Disponible"
  cover:     "images/cover.jpg",
  photo:     "images/photo.jpg",
  phone:     "+21697380429",
  whatsapp:  "21697380429",                          // ex: "21697380429" (sans le +)
  email:     "",
  website:   "https://cotebois.tn",
  address:   "Route Midoun km 4, Djerba, Houmt El Souk 4180, Tunisie",
  services: [
    { fr: "Menuiserie traditionnelle", ar: "نجارة تقليدية", en: "Traditional carpentry" },
    { fr: "Mobilier artisanal en bois", ar: "أثاث خشبي حرفي", en: "Handcrafted wooden furniture" },
    { fr: "Salon arabe traditionnel", ar: "جلسة عربية تقليدية", en: "Traditional Arabic seating" },
    { fr: "Coffres et objets en bois", ar: "صناديق وتحف من الخشب", en: "Wooden chests & decor items" },
    { fr: "Décoration", ar: "ديكور", en: "Decor" },
    { fr: "Show room artisanat en bois", ar: "قاعة عرض حرف الخشب", en: "Wood crafts showroom" }
  ],
  whatsappText: { fr: "Bonjour, je vous contacte depuis votre carte.", ar: "مرحبا، نتواصل معاك من البطاقة.", en: "Hello, I'm contacting you from your card." },
  social: {
    instagram: "https://www.instagram.com/cote.bois",
    threads:   "https://www.threads.com/@cote.bois",
    facebook:  "", linkedin: "", tiktok: "", youtube: "", x: "", snapchat: "", telegram: ""
  },
  gallery: ["images/work-1.jpg", "images/work-2.jpg", "images/work-3.mp4"]
};

if (typeof module !== "undefined") module.exports = PROFILE;
