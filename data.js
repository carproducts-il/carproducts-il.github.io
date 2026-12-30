// מבצע סוף שנה: התאריך מוגדר ב-sale.endsText (14.1).
/* data.js — נתוני אתר מוצרים לרכב. להחלפת מוצר משנים רק את הקובץ הזה. */
window.SHOP = {
  name: "מוצרים לרכב",
  tagline: "",
  whatsapp: "972544988818",
  phoneDisplay: "054-498-8818",
  email: "",

  sale: { on: true, strip: "מבצע סוף שנה · משלוח חינם בכל הארץ", pill: "מחירי השקה", badge: "", endsText: "14.1" },
  shipping: {
    free: true,
    short: "משלוח חינם",
    full: "משלוח חינם על כל הזמנה, עד הבית, בכל הארץ.",
    eta: "9 עד 20 ימי עסקים"
  },
  returns: { days: 14, lines: [
    "ביטול עד 14 יום מיום קבלת המוצר. מוצר שלא נעשה בו שימוש מוחזר במלואו. מוצר שנעשה בו שימוש, בניכוי ירידת ערך.",
    "מוצר שהגיע פגום או לא תואם למה שהוזמן - המשלוח חזרה עליי. ביטול מכל סיבה אחרת - המשלוח חזרה על חשבון הלקוח.",
    "ההחזר הכספי עד 14 יום מקבלת ההודעה, באותו אמצעי תשלום. אין דמי ביטול."
  ]},

  theme: { brand: "#173a5e", brand2: "#22558a", accent: "#b8342a", bg: "#f7f8fa", ink: "#14171b" },

  hero: {
    title: "אביזרים קטנים שמסדרים את הרכב",
    sub: "כיסויי הגה, קישוט לפנים, מחזיקי טלפון, תאורה וניחוח. מה שמשדרג את הרכב בלי לפרק חצי אוטו.",
    cta: "לקטלוג"
  },

  products: [
    { id: "steering-cover-crystal", name: "כיסוי הגה קריסטל בלינג", price: 49, prevPrice: 0, category: "כיסויי הגה",
      short: "כיסוי הגה עם קריסטלים שתופסים אור. מתאים להגה 37-38 ס\"מ, אחיזה צמודה ובטוחה.", long: [], note: "",
      img: "img-steering-cover-crystal (2).jpg", alt: "כיסוי הגה קריסטל בלינג", delivery_min: 9, delivery_max: 20 },
    { id: "bling-set-7", name: "סט בלינג 7 חלקים לרכב", price: 49, prevPrice: 0, category: "כיסויי הגה",
      short: "סט מתנה: כיסוי הגה, שני כיסויי חגורה, כיסוי ידית הילוכים ושני כיסויי כוס, הכל בקריסטלים.", long: [], note: "",
      img: "img-bling-set-7 (2).jpg", alt: "סט בלינג 7 חלקים לרכב", delivery_min: 9, delivery_max: 20 },
    { id: "steering-cover-pu", name: "כיסוי הגה מעור PU בעיצוב מובלט", price: 45, prevPrice: 0, category: "כיסויי הגה",
      short: "כיסוי הגה מעור PU עם עיצוב מובלט, קוטר 38 ס\"מ, מתאים לכל עונות השנה.", long: [], note: "",
      img: "img-steering-cover-pu (2).jpg", alt: "כיסוי הגה מעור PU בעיצוב מובלט", delivery_min: 9, delivery_max: 20 },
    { id: "steering-cover-microfiber", name: "כיסוי הגה מיקרו-פייבר נגד החלקה", price: 45, prevPrice: 0, category: "כיסויי הגה",
      short: "כיסוי הגה מיקרו-פייבר עם אחיזה נגד החלקה, 38 ס\"מ, נעים ביד בקיץ ובחורף.", long: [], note: "",
      img: "img-steering-cover-microfiber (2).jpg", alt: "כיסוי הגה מיקרו-פייבר נגד החלקה", delivery_min: 9, delivery_max: 20 },
    { id: "start-button-ring", name: "טבעת יהלום לכפתור ההתנעה", price: 40, prevPrice: 0, category: "קישוט פנים",
      short: "טבעת קריסטל שנדבקת סביב כפתור ההתנעה ונותנת מבט יוקרתי בפנים הרכב.", long: [], note: "",
      img: "img-start-button-ring (2).jpg", alt: "טבעת יהלום לכפתור ההתנעה", delivery_min: 9, delivery_max: 20 },
    { id: "phone-holder-crystal", name: "מחזיק טלפון קריסטל לפתח מיזוג", price: 40, prevPrice: 0, category: "מעמדי טלפון",
      short: "מחזיק טלפון עם קריסטלים שמתחבר לפתח המיזוג בלי דבק ומסתובב 360 מעלות.", long: [], note: "",
      img: "img-phone-holder-crystal (2).jpg", alt: "מחזיק טלפון קריסטל לפתח מיזוג", delivery_min: 9, delivery_max: 20 },
    { id: "dashboard-dog", name: "כלב מנענע ראש לדשבורד", price: 40, prevPrice: 0, category: "קישוט פנים",
      short: "כלב קטן שמנענע את הראש עם כל תנועה של הרכב. יושב על הדשבורד עם דבק.", long: [], note: "",
      img: "img-dashboard-dog (2).jpg", alt: "כלב מנענע ראש לדשבורד", delivery_min: 9, delivery_max: 20 },
    { id: "dash-clock", name: "שעון דשבורד עם טמפרטורה ולחות", price: 40, prevPrice: 0, category: "קישוט פנים",
      short: "שעון דשבורד אנלוגי שמראה גם טמפרטורה ולחות בתא. נראה כמו חלק מקורי מהרכב.", long: [], note: "",
      img: "img-dash-clock (2).jpg", alt: "שעון דשבורד עם טמפרטורה ולחות", delivery_min: 9, delivery_max: 20 },
    { id: "belt-leopard", name: "כיסויי חגורת בטיחות בהדפס נמר", price: 45, prevPrice: 0, category: "קישוט פנים",
      short: "שני כיסויים רכים לחגורת הבטיחות בהדפס נמר. מונעים חיכוך מהצוואר ומוסיפים צבע לתא.", long: [], note: "",
      img: "img-belt-leopard (2).jpg", alt: "כיסויי חגורת בטיחות בהדפס נמר", delivery_min: 9, delivery_max: 20 },
    { id: "air-freshener", name: "מטהר אוויר עם שמנים אתריים לוונט", price: 40, prevPrice: 0, category: "ניחוח",
      short: "מפיץ ריח שמתחבר לפתח המיזוג. שמנים אתריים בלי אלכוהול, ניחוח שמחזיק חודשים.", long: [], note: "",
      img: "img-air-freshener (2).jpg", alt: "מטהר אוויר עם שמנים אתריים לוונט", delivery_min: 9, delivery_max: 20 },
    { id: "neck-pillow", name: "כרית צוואר בזיכרון קצף", price: 45, prevPrice: 0, category: "נוחות",
      short: "כרית צוואר שמתאימה את עצמה לתנוחה ומורידה עומס מהצוואר בנסיעות ארוכות.", long: [], note: "",
      img: "img-neck-pillow (2).jpg", alt: "כרית צוואר בזיכרון קצף", delivery_min: 9, delivery_max: 20 },
    { id: "tissue-box-monkey", name: "קופסת טישו מעור בצורת קוף", price: 45, prevPrice: 0, category: "קישוט פנים",
      short: "קופסת טישו מעור בצורת קוף שמתלבשת על משענת היד. פריט שיחה אמיתי.", long: [], note: "",
      img: "img-tissue-box-monkey (2).jpg", alt: "קופסת טישו מעור בצורת קוף", delivery_min: 9, delivery_max: 20 },
    { id: "led-strip-usb", name: "פס LED USB 5V באורך 5 מטר", price: 45, prevPrice: 0, category: "תאורה",
      short: "פס לד ניאון גמיש עם חיבור USB 5V. תשעה צבעים, מתאים לכל פנים רכב.", long: [], note: "",
      img: "img-led-strip-usb (2).jpg", alt: "פס LED USB 5V באורך 5 מטר", delivery_min: 9, delivery_max: 20 },
    { id: "rgb-footwell", name: "תאורת אווירה פנימית - פסי RGB לרגליים", price: 49, prevPrice: 0, category: "תאורה",
      short: "פסי לד RGB לתאורת רגליים עם חיבור USB. עשרות אפקטים ושליטה בשלט.", long: [], note: "",
      img: "img-rgb-footwell (2).jpg", alt: "תאורת אווירה פנימית - פסי RGB לרגליים", delivery_min: 9, delivery_max: 20 },
    { id: "el-wire-strip", name: "פס לד EL מתכוונן", price: 45, prevPrice: 0, category: "תאורה",
      short: "פס לד EL גמיש שאפשר לקצר לאורך הרצוי. תאורה אחידה ורכה, מתחבר ל-USB.", long: [], note: "",
      img: "img-el-wire-strip (2).jpg", alt: "פס לד EL מתכוונן", delivery_min: 9, delivery_max: 20 }
  ],

  statement: { updated: "27 בדצמבר 2026", coordinatorName: "", coordinatorContact: "", physical: "החנות פועלת באופן מקוון בלבד, ואין לה חנות פיזית." }
};
