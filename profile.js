const PROFILE = {
  defaultLang: "fr",                      // "fr" | "ar" | "en"
  firstName: "Cote Bois",
  lastName:  "",
  title: {
    fr: "Magasin de meubles et comptoirs",
    ar: "نجارة عامة وديكور · قاعة عرض",
    en: "Furniture & counters store"
  },
  company: "",
  bio: {
    fr: "Menuiserie générale & décor. Show room d'articles artisanaux en bois.",
    ar: "نجارة عامة وديكور. قاعة عرض لمنتجات الخشب الحرفية.",
    en: "General carpentry & decor. Showroom of handcrafted wooden items."
  },
  available: false,                       // mets true pour afficher le badge "Disponible"
  cover:     "images/cover.jpg",
  photo:     "images/photo.jpg",
  phone:     "+21697380429",                          // ex: "+216XXXXXXXX"
  whatsapp:  "21697380429",                         // ex: "216XXXXXXXX" (sans le +)
  email:     "",
  website:   "https://cotebois.tn",
  address:   "Route Midoun km 4, Djerba, Houmt El Souk 4180, Tunisie",
  services: [
    { fr: "Menuiserie générale", ar: "نجارة عامة", en: "General carpentry" },
    { fr: "Décoration", ar: "ديكور", en: "Decor" },
    { fr: "Meubles et comptoirs", ar: "أثاث وكونتوارات", en: "Furniture & counters" },
    { fr: "Show room artisanat en bois", ar: "قاعة عرض حرف الخشب", en: "Wood crafts showroom" }
  ],
  whatsappText: { fr: "Bonjour, je vous contacte depuis votre carte.", ar: "مرحبا، نتواصل معاك من البطاقة.", en: "Hello, I'm contacting you from your card." },
  social: {
    instagram: "https://www.instagram.com/cote.bois",
    facebook:  "", linkedin: "", tiktok: "", youtube: "", x: "", snapchat: "", telegram: ""
  },
  gallery: ["images/work-1.jpg", "images/work-2.jpg", "images/work-3.mp4"]
};

if (typeof module !== "undefined") module.exports = PROFILE;
