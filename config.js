/*
 * إعدادات متجر قرطاسية ألوان التميز العلمية — مخطط الرياض
 * عدّل القيم أدناه لتحديث بيانات التواصل والعنوان والأسعار في كامل الموقع فوراً.
 */
window.STORE_CONFIG = {
  storeName: "قرطاسية ألوان التميز العلمية",
  shortName: "ألوان التميز",
  district: "مخطط الرياض",
  tagline: "كل ما يحتاجه الطالب والمبدع... تحت سقف واحد",
  currency: "ر.س",
  vatRate: 0.15, // ضريبة القيمة المضافة 15%
  vatLabel: "ضريبة القيمة المضافة (15%)",
  currencyNote: "تُضاف ضريبة القيمة المضافة (15%) تلقائياً في الحاسبة والسلة وعند إرسال الطلب.",
  whatsappNumber: "966556466299",
  phoneDisplay: "0556466299",
  addressText: "مخطط الرياض",
  hoursText: "السبت – الخميس: 8:00 ص – 10:30 م | الجمعة: 4:00 م – 10:30 م",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=%D9%85%D8%AE%D8%B7%D8%B7+%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B6",
  instagramHandle: "@alwan_altamayuz",

  // أسعار الطباعة والتصوير الرسمية (محدّثة: أبيض وأسود 10 أوراق بريال، ملون ورقتان بريال)
  printServices: [
    { id: "bw_a4", label: "طباعة / تصوير أبيض وأسود A4 (10 أوراق بريال)", short: "A4 أبيض وأسود", price: 0.1, display: "10 أوراق بريال" },
    { id: "color_a4", label: "طباعة ملون A4 (ورقتان بريال)", short: "A4 ملون", price: 0.5, display: "ورقتان بريال" },
    { id: "pdf_pull", label: "سحب PDF (3 أوراق بريال)", short: "سحب PDF", price: 1 / 3, display: "3 أوراق بريال" },
    { id: "bw_a3", label: "طباعة أسود A3", short: "طباعة أسود A3", price: 1, display: "1 ريال / ورقة" },
    { id: "copy_bw_a3", label: "تصوير A3 أسود", short: "تصوير A3 أسود", price: 2, display: "2 ريال / ورقة" },
    { id: "color_a3", label: "طباعة ملون A3", short: "A3 ملون", price: 3, display: "3 ريال / ورقة" },
    { id: "card_a4_1", label: "طباعة ورق مقوى A4 (وجه واحد)", short: "ورق مقوى A4", price: 3, display: "3 ريال / ورقة" },
    { id: "card_a4_2", label: "طباعة ورق مقوى A4 (وجهين)", short: "ورق مقوى A4 وجهين", price: 5, display: "5 ريال / ورقة" },
    { id: "sticker_a4", label: "طباعة ورق استيكر A4", short: "استيكر A4", price: 3, display: "3 ريال / ورقة" },
    { id: "card_color_a3", label: "طباعة ملون ورق مقوى A3", short: "ملون مقوى A3", price: 7, display: "7 ريال / ورقة" },
    { id: "tshirt", label: "طباعة ورقة تيشرت (ملون أو أبيض)", short: "ورقة تيشرت", price: 7, display: "7 ريال / ورقة" },
  ],

  // أسعار تغليف الحديد والشطرطون والتغليف الحراري الرسمية
  bindingOptions: [
    { key: "none", label: "بدون تغليف", price: 0 },
    { key: "tape", label: "تغليف شطرطون", price: 3 },
    { key: "lam_a4", label: "تغليف حراري مقاس A4", price: 3 },
    { key: "lam_a3", label: "تغليف حراري مقاس A3", price: 7 },
    { key: "wire_9", label: "سلك حديد رقم 9", price: 5 },
    { key: "wire_11_12", label: "سلك حديد رقم 11+12", price: 6 },
    { key: "wire_14", label: "سلك حديد رقم 14", price: 7 },
    { key: "wire_16", label: "سلك حديد رقم 16", price: 8 },
    { key: "wire_19", label: "سلك حديد رقم 19", price: 9 },
    { key: "wire_22", label: "سلك حديد رقم 22", price: 10 },
    { key: "wire_24_26", label: "سلك حديد رقم 24+26", price: 12 },
    { key: "wire_28", label: "سلك حديد رقم 28", price: 13 },
    { key: "wire_30_32", label: "سلك حديد رقم 30+32", price: 14 },
  ],

  // خدمات إضافية (كتابة ونسخ وبحوث)
  extraServices: [
    { id: "srv_cv", name: "كتابة سيرة ذاتية (CV)", price: 15, unit: "للملف" },
    { id: "srv_letter", name: "كتابة خطاب", price: 10, unit: "للورقة" },
    { id: "srv_brochure_1", name: "مطوية وجه واحد", price: 10, unit: "للتصميم/الورقة" },
    { id: "srv_brochure_2", name: "مطوية وجهين", price: 15, unit: "للتصميم/الورقة" },
    { id: "srv_research", name: "عمل بحوث", price: 2, unit: "للورقة" },
    { id: "srv_usb", name: "نسخ USB", price: 3, unit: "للخدمة" },
    { id: "srv_cd", name: "نسخ وتحويل CD أو DVD", price: 3, unit: "للقرص" },
    { id: "srv_tshirt", name: "طباعة ورقة تيشرت (ملون أو أبيض)", price: 7, unit: "للورقة" },
  ],
};
