/*
 * إعدادات متجر قرطاسية ألوان التميز العلمية — مخطط الرياض
 * عدّل القيم أدناه لتحديث بيانات التواصل والعنوان ومواعيد العمل في كامل الموقع فوراً.
 */
window.STORE_CONFIG = {
  storeName: "قرطاسية ألوان التميز العلمية",
  shortName: "ألوان التميز",
  district: "مخطط الرياض",
  tagline: "كل ما يحتاجه الطالب والمبدع... تحت سقف واحد",
  currency: "ر.س", // عدّلها إلى "ر.ي" أو أي عملة أخرى حسب موقعك
  currencyNote: "الأسعار استرشادية وقابلة للتعديل من ملف config.js",
  whatsappNumber: "966556466299", // رقم الواتساب بصيغة دولية بدون +
  phoneDisplay: "0556466299",
  addressText: "مخطط الرياض",
  hoursText: "السبت – الخميس: 8:00 ص – 10:30 م | الجمعة: 4:00 م – 10:30 م",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=%D9%85%D8%AE%D8%B7%D8%B7+%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B6",
  instagramHandle: "@alwan_altamayuz",
  printingRates: {
    bwSingle: { A4: 0.5, A5: 0.35, A3: 1.5 },
    colorSingle: { A4: 1.5, A5: 1.0, A3: 4.0 },
    duplexMultiplier: 1.7,
    binding: {
      none: { label: "بدون تغليف", price: 0 },
      spiral: { label: "سلك حلزوني مع غلاف شفاف", price: 5 },
      thermal: { label: "تغليف حراري / تلصيق", price: 8 },
      folder: { label: "ملف عرض فاخر", price: 6 },
    },
  },
};
