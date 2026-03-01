import { useState, useEffect } from "react";

// ── CSS injection ─────────────────────────────────────────────────────────────
if (typeof document !== "undefined") {
  const s = document.createElement("style");
  s.textContent = `
    * { box-sizing: border-box; }
    body { margin: 0; overflow-x: hidden; }
    button:hover { opacity: 0.88; transform: translateY(-1px); }
    button:active { transform: translateY(0); opacity: 1; }
    @keyframes fadeInDown {
      from { opacity: 0; transform: translateX(-50%) translateY(-12px); }
      to   { opacity: 1; transform: translateX(-50%) translateY(0); }
    }
    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-6px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(s);
}

// ── Translations ──────────────────────────────────────────────────────────────
const T = {
  he: {
    dir: "rtl",
    appName: "השולחן הדו לשוני",
    appNameSub: "الطاولة ثنائية اللغة",
    nav: {
      home: "דף הבית",
      order: "בחירת המנה שלי",
      view: "צפייה בהזמנה ועריכה",
      lang: "בחירת שפה",
      admin: "הגדרות (למנהל בלבד)",
    },
    home: {
      btn1: "בחירת המנה שלי",
      btn2: "בחירת שפה",
      body: `השולחן הדו לשוני - בחירת המנה שלי\n\nאיזה כייף שיש עוד סיבה להיפגש ולבלות, כדי שנוכל לשבת סביב השולחן וליהנות מהזמן יחד, בנינו את האפליקציה הזו שתעזור לנו עם ההזמנות:\n\n🍽️ בחרו את המנה שאתם אוהבים: עברו על התפריט ובחרו את המנה הטעימה שמתחשק לכם.\n\n💰 מחיר המנה ברור: ליד כל מנה מופיע המחיר שלה.\n\n🧾 החשבון הסופי: בסיום, האפליקציה תראה לכם את המחיר הסופי לתשלום – בלי סיבוכים וחישובים מיותרים.\n\nמחכה לכם סביב השולחן!\nתודה סירין`,
    },
    order: {
      title: "בחירת המנה שלי",
      selectName: "בחרו את שמכם",
      selectNamePlaceholder: "-- בחרו שם --",
      categories: { salads: "סלטים", main: "מנה עיקרית", dessert: "קינוח", drinks: "שתייה" },
      tip: "טיפ למלצר",
      tipNone: "ללא טיפ",
      tipCalc: "= ",
      total: 'סה"כ לתשלום',
      submit: "שמירת הזמנה",
      edit: "עדכון הזמנה",
      currency: "₪",
      noItems: "אין פריטים בקטגוריה זו",
      selectNameFirst: "אנא בחרו שם תחילה",
      orderSaved: "הזמנה נשמרה בהצלחה! ✓",
      orderUpdated: "הזמנה עודכנה בהצלחה! ✓",
      selectAtLeastOne: "אנא בחרו לפחות מנה אחת",
      existingOrderNotice: "נמצאה הזמנה קיימת – הבחירות שלך נטענו אוטומטית. ערוך ולחץ עדכון לשמירה.",
    },
    view: {
      title: "צפייה בהזמנה ועריכה",
      noOrders: "אין הזמנות עדיין",
      teacher: "שם המורה",
      items: "מנות",
      tip: "טיפ",
      total: 'סה"כ',
      edit: "עריכה",
      delete: "מחיקה",
      deleteConfirm: "האם אתה בטוח שברצונך למחוק את ההזמנה של",
      deleteConfirmBtn: "מחיקה",
      cancel: "ביטול",
      currency: "₪",
    },
    admin: {
      title: "הגדרות (למנהל בלבד)",
      loginTitle: "התחברות למנהל",
      email: "אימייל",
      password: "סיסמה",
      loginBtn: "התחבר",
      loginError: "סיסמה שגויה. אנא נסו שוב.",
      logout: "התנתקות",
      tabs: {
        menu: "סוגי המאכלים",
        teachers: "שמות המורים",
        tip: "טיפ למלצר",
        deleteAll: "מחיקת כל ההזמנות",
        export: "ייצוא הזמנות",
      },
      menu: {
        title: "ניהול תפריט",
        addTitle: "➕ הוספת מנה חדשה",
        name: "שם המנה",
        price: "מחיר (₪)",
        category: "קטגוריה",
        add: "הוסף מנה",
        editLabel: "✏️ עריכה",
        deleteLabel: "🗑️ מחיקה",
        saveEdit: "✓ שמור",
        cancelEdit: "✕ ביטול",
        confirmDelete: "האם למחוק את המנה",
        confirmDeleteBtn: "מחק",
        confirmCancel: "ביטול",
        noItems: "אין מנות בקטגוריה זו",
        catSection: "ניהול קטגוריות",
        addCatTitle: "➕ הוספת קטגוריה חדשה",
        addCatPlaceholder: "שם הקטגוריה (עברית / ערבית)",
        addCatBtn: "הוסף קטגוריה",
        renameCat: "✏️",
        deleteCat: "🗑️",
        saveCatEdit: "✓",
        cancelCatEdit: "✕",
        confirmDeleteCat: "האם למחוק את הקטגוריה",
        confirmDeleteCatWarn: "כל המנות בקטגוריה זו יימחקו גם כן!",
        confirmDeleteCatBtn: "מחק קטגוריה",
        confirmCatCancel: "ביטול",
        dishesInCat: "מנות",
      },
      teachers: {
        title: "שמות המורים",
        addTitle: "➕ הוספת מורה",
        newName: "שם מורה חדש",
        addBtn: "הוסף",
        editLabel: "✏️",
        deleteLabel: "🗑️",
        saveEdit: "✓",
        cancelEdit: "✕",
        confirmDelete: "האם למחוק את",
        confirmDeleteBtn: "מחק",
        confirmCancel: "ביטול",
        bulkTitle: "📋 ייבוא רשימה בבת אחת",
        placeholder: "הדביקו רשימת שמות (שם בכל שורה)",
        bulkSave: "שמור רשימה",
        bulkSaved: "נשמר! ✓",
        current: "רשימת המורים הנוכחית",
        sorted: "(ממוין אלפביתית)",
        empty: "אין מורים ברשימה",
      },
      tip: {
        title: "הגדרת טיפ (%)",
        min: "מינימום %",
        max: "מקסימום %",
        step: "צעדים %",
        save: "שמור שינויים",
        saved: "נשמר! ✓",
        preview: "תצוגה מקדימה של האפשרויות",
        liveHint: "השינויים מתעדכנים בזמן אמת בעמוד ההזמנה",
      },
      deleteAll: {
        title: "מחיקת כל ההזמנות",
        warning: "פעולה זו תמחק את כל ההזמנות הקיימות ללא אפשרות שחזור!",
        btn: "מחק את כל ההזמנות",
        confirm: "אישור סופי: האם אתה בטוח לחלוטין שברצונך למחוק את כל ההזמנות?",
        confirmBtn: "כן, מחק הכל",
        cancel: "ביטול",
        done: "כל ההזמנות נמחקו ✓",
      },
      export: {
        title: "ייצוא הזמנות",
        btn1: "רשימת ההזמנות למסעדה",
        btn2: "רשימת ההזמנות כולל הטיפים",
        chooseFormat: "בחרו פורמט ייצוא",
        file: "📥 קובץ (PDF)",
        view: "👁️ צפייה",
        cancel: "ביטול",
        noOrders: "אין הזמנות לייצוא",
        close: "סגור",
      },
    },
    langOptions: [{ code: "he", label: "עברית" }, { code: "ar", label: "ערבית" }],
  },

  ar: {
    dir: "rtl",
    appName: "الطاولة ثنائية اللغة",
    appNameSub: "השולחן הדו לשוני",
    nav: {
      home: "الصفحة الرئيسية",
      order: "اختيار وجبتي",
      view: "عرض الطلبية وتعديلها",
      lang: "اختيار اللغة",
      admin: "الإعدادات (للمدير فقط)",
    },
    home: {
      btn1: "اختيار وجبتي",
      btn2: "اختيار اللغة",
      body: `الطاولة ثنائية اللغة - اختيار وجبتي\n\nما أجمل أن يكون لدينا سبب آخر للّقاء وقضاء وقت ممتع معاً. ولكي نتمكن من الجلوس حول الطاولة والاستمتاع بوقتنا، صممنا هذا التطبيق ليساعدنا في تنظيم الطلبيات:\n\n🍽️ اختاروا الوجبة اللي بتحبوها: تصفحوا القائمة واختاروا الوجبة الزاكية اللي جاي على بالكم.\n\n💰 سعر الوجبة واضح: بجانب كل وجبة بيظهر سعرها.\n\n🧾 الحساب النهائي: في النهاية، التطبيق راح يعرضلكم السعر النهائي للدفع – بدون تعقيدات أو حسابات زايدة.\n\nبانتظاركم حول الطاولة!\nشكراً سيرين`,
    },
    order: {
      title: "اختيار وجبتي",
      selectName: "اختاروا اسمكم",
      selectNamePlaceholder: "-- اختاروا اسماً --",
      categories: { salads: "سلطات", main: "الطبق الرئيسي", dessert: "حلويات", drinks: "مشروبات" },
      tip: "إكرامية للنادل",
      tipNone: "بدون إكرامية",
      tipCalc: "= ",
      total: "المجموع النهائي",
      submit: "حفظ الطلبية",
      edit: "تحديث الطلبية",
      currency: "₪",
      noItems: "لا توجد عناصر في هذه الفئة",
      selectNameFirst: "الرجاء اختيار الاسم أولاً",
      orderSaved: "تم حفظ الطلبية بنجاح! ✓",
      orderUpdated: "تم تحديث الطلبية بنجاح! ✓",
      selectAtLeastOne: "الرجاء اختيار وجبة واحدة على الأقل",
      existingOrderNotice: "تم العثور على طلبية موجودة – تم تحميل اختياراتك تلقائياً. عدّل واضغط تحديث للحفظ.",
    },
    view: {
      title: "عرض الطلبية وتعديلها",
      noOrders: "لا توجد طلبيات بعد",
      teacher: "اسم المعلم/ة",
      items: "الوجبات",
      tip: "إكرامية",
      total: "المجموع",
      edit: "تعديل",
      delete: "حذف",
      deleteConfirm: "هل أنت متأكد من حذف طلبية",
      deleteConfirmBtn: "حذف",
      cancel: "إلغاء",
      currency: "₪",
    },
    admin: {
      title: "الإعدادات (للمدير فقط)",
      loginTitle: "تسجيل دخول المدير",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      loginBtn: "تسجيل الدخول",
      loginError: "كلمة المرور غير صحيحة. يرجى المحاولة مرة أخرى.",
      logout: "تسجيل الخروج",
      tabs: {
        menu: "أنواع الأطعمة",
        teachers: "أسماء المعلمين",
        tip: "الإكرامية",
        deleteAll: "حذف جميع الطلبيات",
        export: "تصدير الطلبيات",
      },
      menu: {
        title: "إدارة القائمة",
        addTitle: "➕ إضافة وجبة جديدة",
        name: "اسم الوجبة",
        price: "السعر (₪)",
        category: "الفئة",
        add: "إضافة وجبة",
        editLabel: "✏️ تعديل",
        deleteLabel: "🗑️ حذف",
        saveEdit: "✓ حفظ",
        cancelEdit: "✕ إلغاء",
        confirmDelete: "هل تريد حذف الوجبة",
        confirmDeleteBtn: "حذف",
        confirmCancel: "إلغاء",
        noItems: "لا توجد وجبات في هذه الفئة",
        catSection: "إدارة الفئات",
        addCatTitle: "➕ إضافة فئة جديدة",
        addCatPlaceholder: "اسم الفئة (عبري / عربي)",
        addCatBtn: "إضافة فئة",
        renameCat: "✏️",
        deleteCat: "🗑️",
        saveCatEdit: "✓",
        cancelCatEdit: "✕",
        confirmDeleteCat: "هل تريد حذف الفئة",
        confirmDeleteCatWarn: "سيتم حذف جميع الوجبات في هذه الفئة أيضاً!",
        confirmDeleteCatBtn: "حذف الفئة",
        confirmCatCancel: "إلغاء",
        dishesInCat: "وجبات",
      },
      teachers: {
        title: "أسماء المعلمين",
        addTitle: "➕ إضافة معلم/ة",
        newName: "اسم المعلم/ة الجديد",
        addBtn: "إضافة",
        editLabel: "✏️",
        deleteLabel: "🗑️",
        saveEdit: "✓",
        cancelEdit: "✕",
        confirmDelete: "هل تريد حذف",
        confirmDeleteBtn: "حذف",
        confirmCancel: "إلغاء",
        bulkTitle: "📋 استيراد قائمة دفعة واحدة",
        placeholder: "الصق قائمة الأسماء (اسم في كل سطر)",
        bulkSave: "حفظ القائمة",
        bulkSaved: "تم الحفظ! ✓",
        current: "قائمة المعلمين الحالية",
        sorted: "(مرتبة أبجدياً)",
        empty: "لا يوجد معلمون في القائمة",
      },
      tip: {
        title: "إعداد الإكرامية (%)",
        min: "الحد الأدنى %",
        max: "الحد الأقصى %",
        step: "الخطوات %",
        save: "حفظ التغييرات",
        saved: "تم الحفظ! ✓",
        preview: "معاينة الخيارات",
        liveHint: "التغييرات تنعكس فوراً في صفحة الطلبية",
      },
      deleteAll: {
        title: "حذف جميع الطلبيات",
        warning: "هذا الإجراء سيحذف جميع الطلبيات الحالية بشكل دائم!",
        btn: "حذف جميع الطلبيات",
        confirm: "تأكيد نهائي: هل أنت متأكد تماماً من حذف جميع الطلبيات؟",
        confirmBtn: "نعم، احذف الكل",
        cancel: "إلغاء",
        done: "تم حذف جميع الطلبيات ✓",
      },
      export: {
        title: "تصدير الطلبيات",
        btn1: "قائمة الطلبيات للمطعم",
        btn2: "قائمة الطلبيات مع الإكراميات",
        chooseFormat: "اختيار صيغة التصدير",
        file: "📥 ملف (PDF)",
        view: "👁️ عرض",
        cancel: "إلغاء",
        noOrders: "لا توجد طلبيات للتصدير",
        close: "إغلاق",
      },
    },
    langOptions: [{ code: "he", label: "עברית" }, { code: "ar", label: "ערבית" }],
  },
};

// ── Constants ─────────────────────────────────────────────────────────────────
const MASTER_PASSWORD = "sireensireen";
const CATEGORIES = ["salads", "main", "dessert", "drinks"];

const defaultSettings = {
  menuItems: [
    { id: 1, category: "salads", name: "סלט ירקות", price: 28 },
    { id: 2, category: "salads", name: "סלט קיסר", price: 35 },
    { id: 3, category: "main",   name: "שניצל עוף", price: 58 },
    { id: 4, category: "main",   name: "פסטה ברוטב עגבניות", price: 52 },
    { id: 5, category: "dessert",name: "עוגת שוקולד", price: 30 },
    { id: 6, category: "drinks", name: "מים", price: 10 },
    { id: 7, category: "drinks", name: "קולה", price: 15 },
  ],
  // Dynamic categories: each has a unique key (slug) and a display label
  categories: [
    { key: "salads",  label: "סלטים" },
    { key: "main",    label: "מנה עיקרית" },
    { key: "dessert", label: "קינוח" },
    { key: "drinks",  label: "שתייה" },
  ],
  teachers: ["אחמד סלימאן", "דביר כץ", "יוסף אבו רמי", "מירה לוי", "נורא חסן", "סירין עותמן"],
  tipConfig: { min: 0, max: 20, step: 5 },
};

// ── Storage ───────────────────────────────────────────────────────────────────
// lang is local per user (localStorage); orders + settings are shared (window.storage)
function loadLocal(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
}
function saveLocal(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}
async function loadShared(key, fallback) {
  try {
    const r = await window.storage.get(key, true);
    return r ? JSON.parse(r.value) : fallback;
  } catch { return fallback; }
}
async function saveShared(key, val) {
  try { await window.storage.set(key, JSON.stringify(val), true); } catch {}
}

// ── Print/PDF helper ──────────────────────────────────────────────────────────
function printA4(html, title) {
  const w = window.open("", "_blank");
  if (!w) return;
  w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title>
<style>
  @page { size: A4 portrait; margin: 15mm; }
  * { box-sizing: border-box; }
  body { font-family: 'Segoe UI', Tahoma, Arial, sans-serif; direction: rtl; color: #1a1a2e; margin: 0; font-size: 13px; }
  h1 { text-align: center; color: #2d6a4f; font-size: 18px; margin: 0 0 16px; }
  h2 { color: #2d6a4f; font-size: 14px; margin: 18px 0 8px; }
  table { width: 100%; border-collapse: collapse; }
  th { background: #2d6a4f; color: #fff; padding: 7px 8px; text-align: center; font-size: 12px; }
  td { padding: 6px 8px; border-bottom: 1px solid #e0e0e0; text-align: center; font-size: 12px; }
  tr:nth-child(even) td { background: #f0faf5; }
  .summary { margin-top: 22px; border-top: 2px solid #2d6a4f; padding-top: 16px; }
  .grand-total { font-weight: bold; font-size: 14px; margin-top: 14px; padding: 9px 14px; background: #d8f3dc; border-radius: 6px; display: inline-block; color: #1b4332; }
  @media print { body { -webkit-print-color-adjust: exact; print-color-adjust: exact; } }
</style></head><body>${html}
<script>window.onload = () => { setTimeout(() => window.print(), 350); }<\/script>
</body></html>`);
  w.document.close();
}

// ── Color tokens ──────────────────────────────────────────────────────────────
const C = {
  green:    "#2d6a4f",
  light:    "#52b788",
  pale:     "#d8f3dc",
  bg:       "#f0faf5",
  card:     "#ffffff",
  text:     "#1a1a2e",
  muted:    "#64748b",
  danger:   "#c0392b",
  dangerBg: "#fee2e2",
};

// ── Style helpers ─────────────────────────────────────────────────────────────
const cardS  = () => ({ background:C.card, borderRadius:16, padding:20, marginBottom:20, boxShadow:"0 2px 16px rgba(45,106,79,.08)", border:`1px solid ${C.pale}` });
const lblS   = () => ({ fontSize:14, fontWeight:600, color:"#334155", marginBottom:6, display:"block" });
const inpS   = () => ({ padding:"10px 14px", borderRadius:10, border:`2px solid ${C.pale}`, fontSize:14, background:"#f8fffe", color:C.text, outline:"none", width:"100%" });
const selS   = () => ({ padding:"10px 14px", borderRadius:10, border:`2px solid ${C.pale}`, fontSize:14, background:"#f8fffe", color:C.text, cursor:"pointer", outline:"none" });

// ══════════════════════════════════════════════════════════════════════════════
// APP ROOT
// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [lang,         setLang]         = useState(() => loadLocal("bl_lang", "he"));
  const [page,         setPage]         = useState("home");
  const [orders,       setOrders]       = useState([]);
  const [settings,     setSettings]     = useState(defaultSettings);
  const [adminAuth,    setAdminAuth]    = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [toast,        setToast]        = useState(null);
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [langOpen,     setLangOpen]     = useState(false);
  const [isMobile,     setIsMobile]     = useState(() => typeof window !== "undefined" && window.innerWidth <= 768);
  const [syncing,      setSyncing]      = useState(true); // loading indicator on boot

  // ── Resize handler ──
  useEffect(() => {
    const h = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);

  // ── Boot: load shared data from persistent storage ──
  useEffect(() => {
    (async () => {
      setSyncing(true);
      const [savedOrders, savedSettings] = await Promise.all([
        loadShared("bl_orders",   []),
        loadShared("bl_settings", defaultSettings),
      ]);
      setOrders(savedOrders);
      setSettings(savedSettings);
      setSyncing(false);
    })();
  }, []);

  // ── Poll for remote changes every 8 seconds ──
  useEffect(() => {
    const interval = setInterval(async () => {
      const [savedOrders, savedSettings] = await Promise.all([
        loadShared("bl_orders",   null),
        loadShared("bl_settings", null),
      ]);
      if (savedOrders   !== null) setOrders(savedOrders);
      if (savedSettings !== null) setSettings(savedSettings);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  // ── Persist lang locally per user ──
  useEffect(() => { saveLocal("bl_lang", lang); }, [lang]);

  // ── Persist orders + settings globally (shared) ──
  const persistOrders = async (newOrders) => {
    setOrders(newOrders);
    await saveShared("bl_orders", newOrders);
  };
  const persistSettings = async (newSettings) => {
    setSettings(newSettings);
    await saveShared("bl_settings", newSettings);
  };

  const t = T[lang];

  const notify = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const go = (p) => {
    setPage(p);
    setMobileOpen(false);
    setLangOpen(false);
    if (p !== "order") setEditingOrder(null);
  };

  const startEdit = (order) => { setEditingOrder(order); setPage("order"); };

  const saveOrder = async (order) => {
    let newOrders;
    if (editingOrder) {
      newOrders = orders.map(o => o.id === order.id ? order : o);
      notify(t.order.orderUpdated);
    } else {
      newOrders = [...orders, order];
      notify(t.order.orderSaved);
    }
    await persistOrders(newOrders);
    setEditingOrder(null);
    setPage("view");
  };

  const navItems = [
    { key: "home",  label: t.nav.home  },
    { key: "order", label: t.nav.order },
    { key: "view",  label: t.nav.view  },
    { key: "admin", label: t.nav.admin },
  ];

  return (
    <div dir={t.dir} style={{ minHeight:"100vh", background:C.bg, fontFamily:"'Segoe UI', Tahoma, Arial, sans-serif", color:C.text, overflowX:"hidden", position:"relative" }}>

      {/* Full-screen loading overlay on boot */}
      {syncing && (
        <div style={{ position:"fixed", inset:0, background:"rgba(255,255,255,.92)", zIndex:9999, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:16 }}>
          <div style={{ fontSize:44 }}>🍽️</div>
          <div style={{ width:48, height:48, border:`5px solid ${C.pale}`, borderTop:`5px solid ${C.green}`, borderRadius:"50%", animation:"spin 0.9s linear infinite" }} />
          <p style={{ color:C.green, fontWeight:700, fontSize:16 }}>טוען נתונים...</p>
        </div>
      )}

      {/* BG blobs */}
      <div style={{ position:"fixed", top:-100, right:-100, width:380, height:380, borderRadius:"50%", background:"radial-gradient(circle,rgba(82,183,136,.14) 0%,transparent 70%)", pointerEvents:"none", zIndex:0 }} />
      <div style={{ position:"fixed", bottom:-80, left:-80, width:300, height:300, borderRadius:"50%", background:"radial-gradient(circle,rgba(45,106,79,.09) 0%,transparent 70%)", pointerEvents:"none", zIndex:0 }} />

      {/* ── HEADER ── */}
      <header style={{ background:"linear-gradient(135deg,#2d6a4f 0%,#1b4332 100%)", boxShadow:"0 4px 24px rgba(0,0,0,.18)", position:"sticky", top:0, zIndex:100 }}>
        <div style={{ maxWidth:1100, margin:"0 auto", padding:"12px 20px", display:"flex", alignItems:"center", justifyContent:"space-between", gap:12 }}>

          {/* Logo */}
          <div onClick={() => go("home")} style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", flexShrink:0 }}>
            <span style={{ fontSize:28 }}>🍽️</span>
            <div>
              <div style={{ color:"#fff", fontWeight:800, fontSize:15, lineHeight:1.2 }}>{t.appName}</div>
              <div style={{ color:C.pale, fontSize:10, opacity:.8 }}>{t.appNameSub}</div>
            </div>
          </div>

          {/* Desktop nav */}
          <nav style={{ display: isMobile ? "none" : "flex", alignItems:"center", gap:6, flexWrap:"wrap" }}>
            {navItems.map(item => (
              <button key={item.key} onClick={() => go(item.key)}
                style={{ background: page===item.key ? "rgba(255,255,255,.18)" : "transparent", border:"none", color: page===item.key ? "#fff" : "rgba(255,255,255,.82)", padding:"7px 13px", borderRadius:8, cursor:"pointer", fontSize:13, fontWeight: page===item.key ? 700 : 500, transition:"all .2s" }}>
                {item.label}
              </button>
            ))}
            {/* Header lang toggle */}
            <div style={{ position:"relative" }}>
              <button onClick={() => setLangOpen(p => !p)}
                style={{ background:C.pale, color:C.green, border:"none", padding:"7px 14px", borderRadius:8, cursor:"pointer", fontSize:13, fontWeight:700 }}>
                🌐 {t.nav.lang} ▾
              </button>
              {langOpen && (
                <div style={{ position:"absolute", top:"110%", right:0, background:"#fff", borderRadius:10, boxShadow:"0 8px 24px rgba(0,0,0,.15)", overflow:"hidden", minWidth:130, zIndex:200, animation:"slideDown .18s ease" }}>
                  {t.langOptions.map(opt => (
                    <button key={opt.code} onClick={() => { setLang(opt.code); setLangOpen(false); }}
                      style={{ display:"block", width:"100%", padding:"10px 16px", background: lang===opt.code ? C.pale : "transparent", border:"none", cursor:"pointer", fontSize:14, textAlign:"right", color: lang===opt.code ? C.green : C.text, fontWeight: lang===opt.code ? 700 : 400 }}>
                      {opt.label}{lang===opt.code ? " ✓" : ""}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Hamburger */}
          <button onClick={() => setMobileOpen(p => !p)}
            style={{ display: isMobile ? "flex" : "none", flexDirection:"column", gap:5, background:"transparent", border:"none", cursor:"pointer", padding:8 }}>
            {[0,1,2].map(i => <span key={i} style={{ display:"block", width:24, height:3, background:"#fff", borderRadius:2 }} />)}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div style={{ background:"#1b4332", padding:"12px 20px 20px", display:"flex", flexDirection:"column", gap:6 }}>
            {navItems.map(item => (
              <button key={item.key} onClick={() => go(item.key)}
                style={{ background: page===item.key ? "rgba(255,255,255,.15)" : "transparent", border:"none", color:"#fff", padding:"11px 14px", borderRadius:8, cursor:"pointer", fontSize:15, textAlign:"right", fontWeight: page===item.key ? 700 : 400 }}>
                {item.label}
              </button>
            ))}
            <div style={{ display:"flex", gap:8, marginTop:8 }}>
              {t.langOptions.map(opt => (
                <button key={opt.code} onClick={() => { setLang(opt.code); setMobileOpen(false); }}
                  style={{ flex:1, padding:"9px 0", background: lang===opt.code ? C.pale : "rgba(255,255,255,.1)", border:"none", color: lang===opt.code ? C.green : "#fff", borderRadius:8, cursor:"pointer", fontSize:14, fontWeight: lang===opt.code ? 700 : 400 }}>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Toast */}
      {toast && (
        <div style={{ position:"fixed", top:72, left:"50%", transform:"translateX(-50%)", background: toast.type==="error" ? C.danger : C.green, color:"#fff", padding:"12px 28px", borderRadius:12, fontWeight:700, fontSize:15, zIndex:999, boxShadow:"0 4px 16px rgba(0,0,0,.22)", animation:"fadeInDown .3s ease", whiteSpace:"nowrap", maxWidth:"90vw", textAlign:"center" }}>
          {toast.msg}
        </div>
      )}

      {/* Main */}
      <main style={{ maxWidth:900, margin:"0 auto", padding:"24px 16px 48px", position:"relative", zIndex:1 }}>
        {page==="home"  && <HomePage   t={t} lang={lang} setLang={setLang} navigateTo={go} />}
        {page==="order" && <OrderPage  t={t} settings={settings} editingOrder={editingOrder} saveOrder={saveOrder} notify={notify} orders={orders} />}
        {page==="view"  && <ViewPage   t={t} orders={orders} deleteOrder={async id => await persistOrders(orders.filter(o => o.id!==id))} editOrder={startEdit} />}
        {page==="admin" && <AdminPage  t={t} settings={settings} setSettings={persistSettings} orders={orders} setOrders={persistOrders} adminAuth={adminAuth} setAdminAuth={setAdminAuth} notify={notify} />}
      </main>

      <footer style={{ textAlign:"center", padding:"18px 16px", color:C.muted, fontSize:13, borderTop:`1px solid ${C.pale}`, background:"#f8fffe" }}>
        🍽️ {t.appName} · {t.appNameSub}
      </footer>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// HOME PAGE
// Buttons are at the VERY TOP. Language button opens inline dropdown.
// ══════════════════════════════════════════════════════════════════════════════
function HomePage({ t, lang, setLang, navigateTo }) {
  const [showLang, setShowLang] = useState(false);
  const lines = t.home.body.split("\n").filter(Boolean);

  return (
    <div>
      <div style={{ background:C.card, borderRadius:24, padding:"28px 24px 32px", boxShadow:"0 4px 32px rgba(45,106,79,.12)", border:`1px solid ${C.pale}`, maxWidth:700, margin:"0 auto" }}>

        {/* ─── ACTION BUTTONS — TOP OF CARD ─── */}
        <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:30 }}>

          {/* Navigate to order */}
          <button
            onClick={() => navigateTo("order")}
            style={{ flex:1, minWidth:160, padding:"13px 20px", background:`linear-gradient(135deg,${C.green} 0%,${C.light} 100%)`, color:"#fff", border:"none", borderRadius:13, cursor:"pointer", fontSize:15, fontWeight:800, boxShadow:"0 4px 14px rgba(45,106,79,.3)", whiteSpace:"nowrap" }}>
            🍽️ {t.home.btn1}
          </button>

          {/* Language selector */}
          <div style={{ position:"relative" }}>
            <button
              onClick={() => setShowLang(p => !p)}
              style={{ padding:"13px 20px", background:C.pale, color:C.green, border:`2px solid ${C.light}`, borderRadius:13, cursor:"pointer", fontSize:15, fontWeight:800, whiteSpace:"nowrap" }}>
              🌐 {t.home.btn2} ▾
            </button>
            {showLang && (
              <div style={{ position:"absolute", top:"110%", right:0, background:"#fff", borderRadius:14, boxShadow:"0 10px 32px rgba(0,0,0,.18)", overflow:"hidden", minWidth:160, zIndex:300, animation:"slideDown .18s ease" }}>
                {t.langOptions.map((opt, idx) => (
                  <button
                    key={opt.code}
                    onClick={() => { setLang(opt.code); setShowLang(false); }}
                    style={{ display:"flex", alignItems:"center", gap:10, width:"100%", padding:"13px 18px", background: lang===opt.code ? C.pale : "transparent", border:"none", borderBottom: idx===0 ? `1px solid ${C.pale}` : "none", cursor:"pointer", fontSize:15, textAlign:"right", color: lang===opt.code ? C.green : C.text, fontWeight: lang===opt.code ? 800 : 400 }}>
                    <span style={{ fontSize:20 }}>{opt.code==="he" ? "🇮🇱" : "🇵🇸"}</span>
                    <span style={{ flex:1 }}>{opt.label}</span>
                    {lang===opt.code && <span style={{ color:C.green, fontWeight:900 }}>✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ─── WELCOME CONTENT ─── */}
        <div style={{ textAlign:"center", fontSize:44, marginBottom:16 }}>🍽️✨</div>
        {lines.map((line, i) => (
          <p key={i} style={{ margin: i===0 ? "0 0 20px" : "10px 0", fontWeight: i===0 ? 800 : 400, fontSize: i===0 ? 19 : 15, color: i===0 ? C.green : "#334155", lineHeight:1.85 }}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ORDER PAGE
// Tip options shown as % values, calculated dynamically from admin tipConfig.
// ══════════════════════════════════════════════════════════════════════════════
function OrderPage({ t, settings, editingOrder, saveOrder, notify, orders }) {
  const [selectedTeacher, setSelectedTeacher] = useState(editingOrder?.teacher || "");
  const [selectedItems,   setSelectedItems]   = useState(editingOrder?.items   || []);
  const [tipPct,          setTipPct]          = useState(editingOrder?.tipPct  ?? 0);
  const [autoLoaded,      setAutoLoaded]      = useState(!!editingOrder);

  // Auto-load existing order when teacher name is selected from dropdown
  useEffect(() => {
    if (!selectedTeacher || editingOrder) return;
    const existing = (orders || []).find(o => o.teacher === selectedTeacher);
    if (existing) {
      setSelectedItems(existing.items || []);
      setTipPct(existing.tipPct ?? 0);
      setAutoLoaded(true);
    } else {
      setSelectedItems([]);
      setTipPct(0);
      setAutoLoaded(false);
    }
  }, [selectedTeacher]);

  // Build tip options list from admin config (as % numbers)
  const { min, max, step } = settings.tipConfig;
  const tipOptions = [];
  const minN  = Number(min)  || 0;
  const maxN  = Number(max)  || 0;
  const stepN = Number(step) || 5;
  for (let v = minN; v <= maxN; v += stepN) tipOptions.push(v);
  if (!tipOptions.includes(0)) tipOptions.unshift(0); // always offer 0%

  const toggleItem = (item) => {
    setSelectedItems(prev => {
      const exists = prev.find(i => i.id === item.id);
      return exists ? prev.filter(i => i.id !== item.id) : [...prev, item];
    });
  };

  const itemsTotal = selectedItems.reduce((s, i) => s + i.price, 0);
  const tipAmount  = Math.round(itemsTotal * tipPct / 100);
  const grandTotal = itemsTotal + tipAmount;

  const handleSubmit = () => {
    if (!selectedTeacher) { notify(t.order.selectNameFirst, "error"); return; }
    if (selectedItems.length === 0) { notify(t.order.selectAtLeastOne, "error"); return; }
    const existingOrder = (orders || []).find(o => o.teacher === selectedTeacher);
    const orderId = editingOrder?.id || (autoLoaded && existingOrder ? existingOrder.id : Date.now());
    saveOrder({
      id:      orderId,
      teacher: selectedTeacher,
      items:   selectedItems,
      tip:     tipAmount,
      tipPct,
      total:   grandTotal,
    });
  };

  return (
    <div>
      <h1 style={{ fontSize:24, fontWeight:800, color:C.green, marginBottom:24, borderBottom:`3px solid ${C.pale}`, paddingBottom:12 }}>
        {t.order.title}
      </h1>

      {/* Teacher select */}
      <div style={cardS()}>
        <label style={lblS()}>{t.order.selectName}</label>
        <select value={selectedTeacher} onChange={e => setSelectedTeacher(e.target.value)} style={selS()}>
          <option value="">{t.order.selectNamePlaceholder}</option>
          {settings.teachers.map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>

      {/* Auto-load notice */}
      {autoLoaded && !editingOrder && (
        <div style={{ background:"#fef9c3", border:"1.5px solid #fde047", borderRadius:12, padding:"10px 16px", marginBottom:20, display:"flex", alignItems:"center", gap:10, fontSize:14, color:"#854d0e" }}>
          <span style={{ fontSize:18 }}>✏️</span>
          <span>{t.order.existingOrderNotice}</span>
        </div>
      )}

      {/* Menu categories — dynamic from settings */}
      {(settings.categories || []).map(catObj => {
        const cat = catObj.key;
        const items = settings.menuItems.filter(i => i.category === cat);
        return (
          <div key={cat} style={cardS()}>
            <h2 style={{ fontSize:17, fontWeight:700, color:C.green, marginBottom:14, marginTop:0 }}>
              {catObj.label}
            </h2>
            {items.length === 0
              ? <p style={{ color:"#94a3b8", fontSize:14, fontStyle:"italic" }}>{t.order.noItems}</p>
              : (
                <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
                  {items.map(item => {
                    const chosen = !!selectedItems.find(i => i.id === item.id);
                    return (
                      <button key={item.id} onClick={() => toggleItem(item)}
                        style={{ padding:"10px 16px", borderRadius:10, border:`2px solid ${chosen ? C.green : C.pale}`, background: chosen ? C.green : "#f8fffe", color: chosen ? "#fff" : C.text, cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:4, minWidth:110, boxShadow: chosen ? "0 4px 12px rgba(45,106,79,.3)" : "none", transition:"all .18s" }}>
                        <span style={{ fontSize:13, fontWeight:600 }}>{item.name}</span>
                        <span style={{ fontSize:12, opacity:.85 }}>{item.price}{t.order.currency}</span>
                      </button>
                    );
                  })}
                </div>
              )
            }
          </div>
        );
      })}

      {/* Tip selector — displayed as % */}
      <div style={cardS()}>
        <h2 style={{ fontSize:17, fontWeight:700, color:C.green, marginBottom:8, marginTop:0 }}>
          {t.order.tip}
        </h2>
        {/* Show calculated ₪ amount when tip > 0 */}
        {tipPct > 0 && itemsTotal > 0 && (
          <p style={{ fontSize:13, color:C.muted, margin:"0 0 12px" }}>
            {tipPct}% {t.order.tipCalc}{tipAmount}{t.order.currency}
          </p>
        )}
        <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
          {tipOptions.map(val => (
            <button key={val} onClick={() => setTipPct(val)}
              style={{ padding:"10px 20px", borderRadius:10, border:`2px solid ${tipPct===val ? C.light : C.pale}`, background: tipPct===val ? C.light : "#f8fffe", color: tipPct===val ? "#fff" : C.text, cursor:"pointer", fontSize:14, fontWeight:600, boxShadow: tipPct===val ? "0 4px 12px rgba(82,183,136,.35)" : "none", transition:"all .18s" }}>
              {val === 0 ? t.order.tipNone : `${val}%`}
            </button>
          ))}
        </div>
      </div>

      {/* Grand total bar */}
      <div style={{ background:`linear-gradient(135deg,${C.green} 0%,${C.light} 100%)`, borderRadius:16, padding:"18px 24px", display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20, color:"#fff" }}>
        <span style={{ fontSize:17, fontWeight:600 }}>{t.order.total}:</span>
        <span style={{ fontSize:28, fontWeight:900 }}>{grandTotal}{t.order.currency}</span>
      </div>

      <button onClick={handleSubmit}
        style={{ width:"100%", padding:14, background:`linear-gradient(135deg,${C.green} 0%,${C.light} 100%)`, color:"#fff", border:"none", borderRadius:14, cursor:"pointer", fontSize:17, fontWeight:800, boxShadow:"0 4px 16px rgba(45,106,79,.3)" }}>
        {(editingOrder || autoLoaded) ? t.order.edit : t.order.submit}
      </button>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// VIEW PAGE
// ══════════════════════════════════════════════════════════════════════════════
function ViewPage({ t, orders, deleteOrder, editOrder }) {
  const [confirmDel, setConfirmDel] = useState(null);

  return (
    <div>
      <h1 style={{ fontSize:24, fontWeight:800, color:C.green, marginBottom:24, borderBottom:`3px solid ${C.pale}`, paddingBottom:12 }}>
        {t.view.title}
      </h1>

      {orders.length === 0
        ? <div style={{ textAlign:"center", padding:"60px 20px", fontSize:18, color:"#94a3b8" }}>{t.view.noOrders} 🍽️</div>
        : (
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            {orders.map(order => (
              <div key={order.id} style={{ background:C.card, borderRadius:16, padding:20, boxShadow:"0 2px 16px rgba(45,106,79,.08)", border:`1px solid ${C.pale}` }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12, flexWrap:"wrap", gap:8 }}>
                  <span style={{ fontSize:17, fontWeight:700, color:C.green }}>{order.teacher}</span>
                  <div style={{ display:"flex", gap:8 }}>
                    <button onClick={() => editOrder(order)} style={{ padding:"6px 14px", background:C.pale, color:C.green, border:"none", borderRadius:8, cursor:"pointer", fontSize:13, fontWeight:600 }}>
                      {t.view.edit} ✏️
                    </button>
                    <button onClick={() => setConfirmDel(order)} style={{ padding:"6px 14px", background:C.dangerBg, color:C.danger, border:"none", borderRadius:8, cursor:"pointer", fontSize:13, fontWeight:600 }}>
                      {t.view.delete} 🗑️
                    </button>
                  </div>
                </div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                  {order.items.map(item => (
                    <span key={item.id} style={{ background:C.pale, color:C.green, padding:"4px 10px", borderRadius:20, fontSize:13 }}>
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )
      }

      {confirmDel && (
        <ModalBox onClose={() => setConfirmDel(null)}>
          <p style={{ fontSize:16, marginBottom:20, lineHeight:1.6 }}>
            {t.view.deleteConfirm} <strong>{confirmDel.teacher}</strong>?
          </p>
          <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
            <Btn danger onClick={() => { deleteOrder(confirmDel.id); setConfirmDel(null); }}>{t.view.deleteConfirmBtn}</Btn>
            <Btn gray  onClick={() => setConfirmDel(null)}>{t.view.cancel}</Btn>
          </div>
        </ModalBox>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ADMIN PAGE
// Login: any email + master password "sireensireen"
// ══════════════════════════════════════════════════════════════════════════════
function AdminPage({ t, settings, setSettings, orders, setOrders, adminAuth, setAdminAuth, notify }) {
  const [password, setPassword] = useState("");
  const [err,      setErr]      = useState("");
  const [tab,      setTab]      = useState("menu");
  const [confirmDelAll, setConfirmDelAll] = useState(false);
  const [exportType,    setExportType]    = useState(null);
  const [viewModal,     setViewModal]     = useState(null);

  const handleLogin = () => {
    if (password === MASTER_PASSWORD) {
      setAdminAuth(true);
      setErr("");
    } else {
      setErr(t.admin.loginError);
    }
  };

  // ─── Login screen ───
  if (!adminAuth) {
    return (
      <div>
        <div style={{ background:C.card, borderRadius:20, padding:32, maxWidth:420, margin:"0 auto", boxShadow:"0 4px 32px rgba(45,106,79,.12)", border:`1px solid ${C.pale}` }}>
          <h1 style={{ fontSize:22, fontWeight:800, color:C.green, marginBottom:24 }}>{t.admin.loginTitle}</h1>
          <div style={{ marginBottom:20 }}>
            <label style={lblS()}>{t.admin.password}</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} style={inpS()}
              autoFocus onKeyDown={e => e.key==="Enter" && handleLogin()} />
          </div>
          {err && <p style={{ color:C.danger, fontSize:14, marginBottom:14 }}>{err}</p>}
          <button onClick={handleLogin}
            style={{ width:"100%", padding:13, background:`linear-gradient(135deg,${C.green} 0%,${C.light} 100%)`, color:"#fff", border:"none", borderRadius:12, cursor:"pointer", fontSize:16, fontWeight:800 }}>
            {t.admin.loginBtn}
          </button>
        </div>
      </div>
    );
  }

  // ─── Generate export HTML ───
  const genHTML = (includeTips) => {
    if (orders.length === 0) return `<p>${t.admin.export.noOrders}</p>`;
    const title     = includeTips ? t.admin.export.btn2 : t.admin.export.btn1;
    const tipHeader   = includeTips ? `<th>${t.view.tip}</th>` : "";
    const rows = orders.map(o => {
      const items    = o.items.map(i => `${i.name} (${i.price}₪)`).join(" · ");
      const foodOnly = o.items.reduce((s,i) => s + i.price, 0);
      const tipCol   = includeTips ? `<td>${o.tip > 0 ? `${o.tip}₪ (${o.tipPct||0}%)` : "-"}</td>` : "";
      const totalWithTipCol = includeTips ? `<td><strong>${foodOnly + (o.tip||0)}₪</strong></td>` : "";
      return `<tr><td>${o.teacher}</td><td style="text-align:right;padding:6px 10px">${items}</td><td>${foodOnly}₪</td>${tipCol}${totalWithTipCol}</tr>`;
    }).join("");

    const dishCount  = {};
    orders.forEach(o => o.items.forEach(item => {
      if (!dishCount[item.name]) dishCount[item.name] = { count:0, price:item.price };
      dishCount[item.name].count++;
    }));
    const foodTotal  = orders.reduce((s,o) => s + o.items.reduce((ss,i) => ss+i.price, 0), 0);
    const tipsTotal  = orders.reduce((s,o) => s + (o.tip||0), 0);
    const grandTotal = includeTips ? foodTotal + tipsTotal : foodTotal;
    const summaryRows = Object.entries(dishCount).map(([name,{count,price}]) =>
      `<tr><td>${name}</td><td>${count}</td><td>${price}₪</td><td>${count*price}₪</td></tr>`
    ).join("");

    const totalWithTipHeader = includeTips ? `<th>סה"כ כולל טיפ</th>` : "";
    return `
      <h1>${title}</h1>
      <table>
        <thead><tr><th>${t.view.teacher}</th><th>הזמנות</th><th>${t.view.total}</th>${tipHeader}${totalWithTipHeader}</tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="summary">
        <h2>סיכום למטבח</h2>
        <table>
          <thead><tr><th>מנה</th><th>כמות</th><th>מחיר ליחידה</th><th>סה"כ</th></tr></thead>
          <tbody>${summaryRows}</tbody>
        </table>
        <div class="grand-total">💰 סה"כ לתשלום: ${grandTotal}₪${includeTips && tipsTotal>0 ? ` (כולל טיפים: ${tipsTotal}₪)` : ""}</div>
      </div>`;
  };

  const handleExport = (format) => {
    const html = genHTML(exportType === "tips");
    const ttl  = exportType==="tips" ? t.admin.export.btn2 : t.admin.export.btn1;
    if (format === "file") { printA4(html, ttl); }
    else { setViewModal({ html, title: ttl }); }
    setExportType(null);
  };

  const tabs = [
    { key:"menu",      label:t.admin.tabs.menu      },
    { key:"teachers",  label:t.admin.tabs.teachers  },
    { key:"tip",       label:t.admin.tabs.tip        },
    { key:"deleteAll", label:t.admin.tabs.deleteAll  },
    { key:"export",    label:t.admin.tabs.export     },
  ];

  return (
    <div>
      {/* Top bar */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:8, marginBottom:24 }}>
        <h1 style={{ fontSize:22, fontWeight:800, color:C.green, margin:0 }}>{t.admin.title}</h1>
        <button onClick={() => setAdminAuth(false)}
          style={{ padding:"8px 16px", background:C.dangerBg, color:C.danger, border:"none", borderRadius:8, cursor:"pointer", fontWeight:600, fontSize:13 }}>
          {t.admin.logout}
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:24 }}>
        {tabs.map(tb => (
          <button key={tb.key} onClick={() => setTab(tb.key)}
            style={{ padding:"8px 16px", background: tab===tb.key ? C.green : C.pale, color: tab===tb.key ? "#fff" : C.green, border:"none", borderRadius:10, cursor:"pointer", fontSize:13, fontWeight:600 }}>
            {tb.label}
          </button>
        ))}
      </div>

      {tab==="menu"      && <MenuTab      t={t} settings={settings} setSettings={setSettings} />}
      {tab==="teachers"  && <TeachersTab  t={t} settings={settings} setSettings={setSettings} />}
      {tab==="tip"       && <TipTab       t={t} settings={settings} setSettings={setSettings} />}

      {tab==="deleteAll" && (
        <div style={cardS()}>
          <h2 style={{ fontSize:17, fontWeight:700, color:C.green, marginTop:0, marginBottom:14 }}>{t.admin.deleteAll.title}</h2>
          <p style={{ color:C.danger, background:C.dangerBg, padding:"10px 14px", borderRadius:10, marginBottom:16, fontSize:14 }}>{t.admin.deleteAll.warning}</p>
          <Btn danger onClick={() => setConfirmDelAll(true)}>{t.admin.deleteAll.btn}</Btn>
          {confirmDelAll && (
            <ModalBox onClose={() => setConfirmDelAll(false)}>
              <p style={{ fontSize:16, marginBottom:20, lineHeight:1.6 }}>{t.admin.deleteAll.confirm}</p>
              <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                <Btn danger onClick={() => { setOrders([]); setConfirmDelAll(false); notify(t.admin.deleteAll.done); }}>
                  {t.admin.deleteAll.confirmBtn}
                </Btn>
                <Btn gray onClick={() => setConfirmDelAll(false)}>{t.admin.deleteAll.cancel}</Btn>
              </div>
            </ModalBox>
          )}
        </div>
      )}

      {tab==="export" && (
        <div style={cardS()}>
          <h2 style={{ fontSize:17, fontWeight:700, color:C.green, marginTop:0, marginBottom:18 }}>{t.admin.export.title}</h2>
          <div style={{ display:"flex", flexWrap:"wrap", gap:12 }}>
            <button onClick={() => setExportType("restaurant")}
              style={{ padding:"12px 20px", background:`linear-gradient(135deg,${C.green} 0%,${C.light} 100%)`, color:"#fff", border:"none", borderRadius:12, cursor:"pointer", fontSize:14, fontWeight:700, boxShadow:"0 4px 12px rgba(45,106,79,.3)" }}>
              📄 {t.admin.export.btn1}
            </button>
            <button onClick={() => setExportType("tips")}
              style={{ padding:"12px 20px", background:`linear-gradient(135deg,${C.green} 0%,${C.light} 100%)`, color:"#fff", border:"none", borderRadius:12, cursor:"pointer", fontSize:14, fontWeight:700, boxShadow:"0 4px 12px rgba(45,106,79,.3)" }}>
              💰 {t.admin.export.btn2}
            </button>
          </div>

          {/* Export format picker modal */}
          {exportType && (
            <ModalBox onClose={() => setExportType(null)}>
              <p style={{ fontSize:16, fontWeight:700, marginBottom:20 }}>{t.admin.export.chooseFormat}</p>
              <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                <Btn green onClick={() => handleExport("file")}>{t.admin.export.file}</Btn>
                <Btn green onClick={() => handleExport("view")}>{t.admin.export.view}</Btn>
                <Btn gray  onClick={() => setExportType(null)}>{t.admin.export.cancel}</Btn>
              </div>
            </ModalBox>
          )}
        </div>
      )}

      {/* View modal */}
      {viewModal && (
        <div onClick={() => setViewModal(null)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.55)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:500, padding:16 }}>
          <div onClick={e => e.stopPropagation()} style={{ background:"#fff", borderRadius:20, padding:28, maxWidth:820, width:"100%", maxHeight:"90vh", overflowY:"auto", boxShadow:"0 8px 40px rgba(0,0,0,.22)" }}>
            <h2 style={{ marginBottom:16, color:C.green }}>{viewModal.title}</h2>
            <div dir="rtl" dangerouslySetInnerHTML={{ __html: viewModal.html }} />
            <button onClick={() => setViewModal(null)}
              style={{ marginTop:20, padding:"10px 24px", background:"#e2e8f0", border:"none", borderRadius:10, cursor:"pointer", fontSize:14 }}>
              ✕ {t.admin.export.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Menu sub-tab — Full CRUD + Dynamic Category Management ──────────────────────
function MenuTab({ t, settings, setSettings }) {
  const tm = t.admin.menu;

  // derive live categories from settings (with fallback for old data)
  const categories = settings.categories || [
    { key:"salads", label:"סלטים" }, { key:"main", label:"מנה עיקרית" },
    { key:"dessert", label:"קינוח" }, { key:"drinks", label:"שתייה" },
  ];

  // ── Dish state ──
  const [form,       setForm]       = useState({ name:"", price:"", category: categories[0]?.key || "" });
  const [editingId,  setEditingId]  = useState(null);
  const [editForm,   setEditForm]   = useState({});
  const [confirmDel, setConfirmDel] = useState(null);

  // ── Category state ──
  const [newCatLabel,    setNewCatLabel]    = useState("");
  const [editingCatKey,  setEditingCatKey]  = useState(null);
  const [editCatLabel,   setEditCatLabel]   = useState("");
  const [confirmDelCat,  setConfirmDelCat]  = useState(null);
  const [showCatSection, setShowCatSection] = useState(false);

  // keep form.category in sync if categories change
  useEffect(() => {
    if (!categories.find(c => c.key === form.category) && categories.length > 0) {
      setForm(p => ({...p, category: categories[0].key}));
    }
  }, [categories]);

  // ── Dish CRUD ──
  const addDish = () => {
    if (!form.name.trim() || !form.price || !form.category) return;
    setSettings(s => ({ ...s, menuItems:[...s.menuItems, { id:Date.now(), ...form, price:Number(form.price) }] }));
    setForm(p => ({ ...p, name:"", price:"" }));
  };

  const startEditDish  = (item) => { setEditingId(item.id); setEditForm({ name:item.name, price:item.price, category:item.category }); };
  const saveEditDish   = (id)   => {
    if (!editForm.name.trim() || !editForm.price) return;
    setSettings(s => ({ ...s, menuItems: s.menuItems.map(i => i.id===id ? { ...i, ...editForm, price:Number(editForm.price) } : i) }));
    setEditingId(null);
  };
  const doDeleteDish = () => {
    setSettings(s => ({ ...s, menuItems: s.menuItems.filter(i => i.id!==confirmDel.id) }));
    setConfirmDel(null);
  };

  // ── Category CRUD ──
  const slugify = (label) => label.trim().toLowerCase().replace(/\s+/g,"-").replace(/[^\w\-א-ת]/g,"") + "-" + Date.now();

  const addCategory = () => {
    const label = newCatLabel.trim();
    if (!label) return;
    const key = slugify(label);
    setSettings(s => ({ ...s, categories: [...(s.categories || categories), { key, label }] }));
    setNewCatLabel("");
  };

  const startEditCat  = (cat) => { setEditingCatKey(cat.key); setEditCatLabel(cat.label); };
  const saveEditCat   = (key) => {
    const label = editCatLabel.trim();
    if (!label) return;
    setSettings(s => ({ ...s, categories: (s.categories || categories).map(c => c.key===key ? { ...c, label } : c) }));
    setEditingCatKey(null);
  };
  const doDeleteCat = () => {
    const key = confirmDelCat.key;
    setSettings(s => ({
      ...s,
      categories: (s.categories || categories).filter(c => c.key!==key),
      menuItems:  s.menuItems.filter(i => i.category!==key),
    }));
    setConfirmDelCat(null);
  };

  return (
    <div style={cardS()}>
      <h2 style={{ fontSize:17, fontWeight:700, color:C.green, marginTop:0, marginBottom:18 }}>{tm.title}</h2>

      {/* ── Category Management (collapsible) ── */}
      <div style={{ marginBottom:24, border:`1.5px solid ${C.light}`, borderRadius:14, overflow:"hidden" }}>
        <button
          onClick={() => setShowCatSection(p => !p)}
          style={{ width:"100%", padding:"12px 16px", background: showCatSection ? C.green : C.pale, color: showCatSection ? "#fff" : C.green, border:"none", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center", fontWeight:700, fontSize:14 }}>
          <span>🗂️ {tm.catSection}</span>
          <span style={{ fontSize:12 }}>{showCatSection ? "▲" : "▼"} ({categories.length})</span>
        </button>

        {showCatSection && (
          <div style={{ padding:16, background:"#f8fffe" }}>
            {/* Add new category */}
            <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:16, flexWrap:"wrap" }}>
              <input
                value={newCatLabel}
                onChange={e => setNewCatLabel(e.target.value)}
                placeholder={tm.addCatPlaceholder}
                style={{ ...inpS(), flex:1, minWidth:160 }}
                onKeyDown={e => e.key==="Enter" && addCategory()}
              />
              <button onClick={addCategory}
                style={{ padding:"10px 18px", background:`linear-gradient(135deg,${C.green},${C.light})`, color:"#fff", border:"none", borderRadius:10, cursor:"pointer", fontWeight:700, fontSize:14, whiteSpace:"nowrap" }}>
                {tm.addCatBtn}
              </button>
            </div>

            {/* Existing categories list */}
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              {categories.map(cat => {
                const count = settings.menuItems.filter(i => i.category===cat.key).length;
                return (
                  <div key={cat.key}>
                    {editingCatKey===cat.key ? (
                      <div style={{ display:"flex", gap:8, alignItems:"center", background:"#fff8e1", border:"2px solid #f59e0b", borderRadius:10, padding:"8px 12px", flexWrap:"wrap" }}>
                        <input value={editCatLabel} onChange={e => setEditCatLabel(e.target.value)}
                          style={{ ...inpS(), flex:1, minWidth:140, borderColor:"#f59e0b" }}
                          onKeyDown={e => { if(e.key==="Enter") saveEditCat(cat.key); if(e.key==="Escape") setEditingCatKey(null); }}
                          autoFocus />
                        <button onClick={() => saveEditCat(cat.key)}
                          style={{ padding:"7px 12px", background:C.green, color:"#fff", border:"none", borderRadius:8, cursor:"pointer", fontWeight:700, fontSize:13 }}>
                          {tm.saveCatEdit}
                        </button>
                        <button onClick={() => setEditingCatKey(null)}
                          style={{ padding:"7px 12px", background:"#e2e8f0", color:C.text, border:"none", borderRadius:8, cursor:"pointer", fontSize:13 }}>
                          {tm.cancelCatEdit}
                        </button>
                      </div>
                    ) : (
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 14px", background:"#fff", borderRadius:10, border:`1px solid ${C.pale}` }}>
                        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                          <span style={{ fontWeight:700, fontSize:14 }}>{cat.label}</span>
                          <span style={{ background:C.pale, color:C.green, fontSize:11, fontWeight:700, padding:"2px 8px", borderRadius:20 }}>
                            {count} {tm.dishesInCat}
                          </span>
                        </div>
                        <div style={{ display:"flex", gap:6 }}>
                          <button onClick={() => startEditCat(cat)}
                            style={{ padding:"5px 10px", background:"#fef9c3", color:"#854d0e", border:"1px solid #fde047", borderRadius:7, cursor:"pointer", fontSize:13, fontWeight:600 }}>
                            {tm.renameCat}
                          </button>
                          <button onClick={() => setConfirmDelCat(cat)}
                            style={{ padding:"5px 10px", background:C.dangerBg, color:C.danger, border:`1px solid #fca5a5`, borderRadius:7, cursor:"pointer", fontSize:13, fontWeight:600 }}>
                            {tm.deleteCat}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ── Add new dish form ── */}
      <div style={{ background:C.bg, borderRadius:12, padding:16, marginBottom:24, border:`1px dashed ${C.light}` }}>
        <p style={{ fontSize:13, fontWeight:700, color:C.green, margin:"0 0 12px" }}>{tm.addTitle}</p>
        <div style={{ display:"flex", flexWrap:"wrap", gap:10, alignItems:"flex-end" }}>
          <div style={{ flex:2, minWidth:150 }}>
            <label style={lblS()}>{tm.name}</label>
            <input value={form.name} onChange={e => setForm(p=>({...p,name:e.target.value}))}
              placeholder={tm.name} style={inpS()} onKeyDown={e=>e.key==="Enter"&&addDish()} />
          </div>
          <div style={{ width:100 }}>
            <label style={lblS()}>{tm.price}</label>
            <input type="number" value={form.price} onChange={e => setForm(p=>({...p,price:e.target.value}))}
              placeholder="₪" style={inpS()} onKeyDown={e=>e.key==="Enter"&&addDish()} />
          </div>
          <div style={{ minWidth:140 }}>
            <label style={lblS()}>{tm.category}</label>
            <select value={form.category} onChange={e=>setForm(p=>({...p,category:e.target.value}))} style={selS()}>
              {categories.map(c=><option key={c.key} value={c.key}>{c.label}</option>)}
            </select>
          </div>
          <button onClick={addDish}
            style={{ padding:"10px 20px", background:`linear-gradient(135deg,${C.green},${C.light})`, color:"#fff", border:"none", borderRadius:10, cursor:"pointer", fontWeight:700, fontSize:14, alignSelf:"flex-end" }}>
            {tm.add}
          </button>
        </div>
      </div>

      {/* ── Categorised dish list ── */}
      {categories.map(catObj => {
        const cat   = catObj.key;
        const items = settings.menuItems.filter(i => i.category===cat);
        return (
          <div key={cat} style={{ marginBottom:20 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
              <h3 style={{ margin:0, color:C.green, fontSize:15, fontWeight:800 }}>{catObj.label}</h3>
              <span style={{ background:C.pale, color:C.green, fontSize:11, fontWeight:700, padding:"2px 8px", borderRadius:20 }}>
                {items.length} {tm.dishesInCat}
              </span>
            </div>

            {items.length===0
              ? <p style={{ fontSize:13, color:"#94a3b8", fontStyle:"italic", marginRight:8 }}>{tm.noItems}</p>
              : items.map(item => (
                <div key={item.id} style={{ marginBottom:6 }}>
                  {editingId===item.id ? (
                    <div style={{ background:"#fff8e1", border:`2px solid #f59e0b`, borderRadius:12, padding:"10px 14px", display:"flex", flexWrap:"wrap", gap:8, alignItems:"center" }}>
                      <input value={editForm.name} onChange={e=>setEditForm(p=>({...p,name:e.target.value}))}
                        style={{ ...inpS(), flex:2, minWidth:120, borderColor:"#f59e0b" }} />
                      <input type="number" value={editForm.price} onChange={e=>setEditForm(p=>({...p,price:e.target.value}))}
                        style={{ ...inpS(), width:80, borderColor:"#f59e0b" }} />
                      <select value={editForm.category} onChange={e=>setEditForm(p=>({...p,category:e.target.value}))}
                        style={{ ...selS(), borderColor:"#f59e0b" }}>
                        {categories.map(c=><option key={c.key} value={c.key}>{c.label}</option>)}
                      </select>
                      <button onClick={()=>saveEditDish(item.id)}
                        style={{ padding:"8px 14px", background:C.green, color:"#fff", border:"none", borderRadius:8, cursor:"pointer", fontWeight:700, fontSize:13 }}>
                        {tm.saveEdit}
                      </button>
                      <button onClick={()=>setEditingId(null)}
                        style={{ padding:"8px 14px", background:"#e2e8f0", color:C.text, border:"none", borderRadius:8, cursor:"pointer", fontSize:13 }}>
                        {tm.cancelEdit}
                      </button>
                    </div>
                  ) : (
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 14px", background:C.bg, borderRadius:10, border:`1px solid ${C.pale}` }}>
                      <div style={{ display:"flex", alignItems:"center", gap:12, flex:1, minWidth:0 }}>
                        <span style={{ fontWeight:600, fontSize:14, color:C.text, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{item.name}</span>
                        <span style={{ background:C.pale, color:C.green, padding:"2px 10px", borderRadius:20, fontSize:13, fontWeight:700, flexShrink:0 }}>{item.price}₪</span>
                      </div>
                      <div style={{ display:"flex", gap:6, flexShrink:0 }}>
                        <button onClick={()=>startEditDish(item)}
                          style={{ padding:"5px 10px", background:"#fef9c3", color:"#854d0e", border:"1px solid #fde047", borderRadius:7, cursor:"pointer", fontSize:13, fontWeight:600 }}>
                          {tm.editLabel}
                        </button>
                        <button onClick={()=>setConfirmDel(item)}
                          style={{ padding:"5px 10px", background:C.dangerBg, color:C.danger, border:`1px solid #fca5a5`, borderRadius:7, cursor:"pointer", fontSize:13, fontWeight:600 }}>
                          {tm.deleteLabel}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))
            }
          </div>
        );
      })}

      {/* Delete dish confirm */}
      {confirmDel && (
        <ModalBox onClose={()=>setConfirmDel(null)}>
          <p style={{ fontSize:16, marginBottom:20, lineHeight:1.6 }}>
            {tm.confirmDelete} <strong>"{confirmDel.name}"</strong>?
          </p>
          <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
            <Btn danger onClick={doDeleteDish}>{tm.confirmDeleteBtn}</Btn>
            <Btn gray onClick={()=>setConfirmDel(null)}>{tm.confirmCancel}</Btn>
          </div>
        </ModalBox>
      )}

      {/* Delete category confirm */}
      {confirmDelCat && (
        <ModalBox onClose={()=>setConfirmDelCat(null)}>
          <p style={{ fontSize:16, marginBottom:8, lineHeight:1.6 }}>
            {tm.confirmDeleteCat} <strong>"{confirmDelCat.label}"</strong>?
          </p>
          <p style={{ fontSize:14, color:C.danger, background:C.dangerBg, padding:"8px 12px", borderRadius:8, marginBottom:20 }}>
            ⚠️ {tm.confirmDeleteCatWarn}
          </p>
          <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
            <Btn danger onClick={doDeleteCat}>{tm.confirmDeleteCatBtn}</Btn>
            <Btn gray onClick={()=>setConfirmDelCat(null)}>{tm.confirmCatCancel}</Btn>
          </div>
        </ModalBox>
      )}
    </div>
  );
}
// ── Teachers sub-tab — Full inline CRUD ──────────────────────────────────────
function TeachersTab({ t, settings, setSettings }) {
  const tt = t.admin.teachers;
  const [newName,    setNewName]    = useState("");
  const [editingIdx, setEditingIdx] = useState(null);
  const [editName,   setEditName]   = useState("");
  const [confirmDel, setConfirmDel] = useState(null); // index
  const [bulkText,   setBulkText]   = useState("");
  const [bulkSaved,  setBulkSaved]  = useState(false);
  const [showBulk,   setShowBulk]   = useState(false);

  const addTeacher = () => {
    const n = newName.trim();
    if (!n || settings.teachers.includes(n)) return;
    const updated = [...settings.teachers, n].sort((a,b) => a.localeCompare(b, undefined, {sensitivity:"base"}));
    setSettings(s => ({...s, teachers:updated}));
    setNewName("");
  };

  const startEdit = (idx) => { setEditingIdx(idx); setEditName(settings.teachers[idx]); };

  const saveEdit = () => {
    const n = editName.trim();
    if (!n) return;
    const updated = settings.teachers.map((t2,i) => i===editingIdx ? n : t2)
      .sort((a,b) => a.localeCompare(b, undefined, {sensitivity:"base"}));
    setSettings(s => ({...s, teachers:updated}));
    setEditingIdx(null);
  };

  const doDelete = () => {
    setSettings(s => ({...s, teachers: s.teachers.filter((_,i) => i!==confirmDel)}));
    setConfirmDel(null);
  };

  const saveBulk = () => {
    const names = bulkText.split("\n").map(s=>s.trim()).filter(Boolean)
      .sort((a,b) => a.localeCompare(b, undefined, {sensitivity:"base"}));
    setSettings(s => ({...s, teachers:names}));
    setBulkSaved(true);
    setTimeout(()=>setBulkSaved(false), 2200);
  };

  return (
    <div style={cardS()}>
      <h2 style={{ fontSize:17, fontWeight:700, color:C.green, marginTop:0, marginBottom:18 }}>{tt.title}</h2>

      {/* ── Quick add one teacher ── */}
      <div style={{ background:C.bg, borderRadius:12, padding:16, marginBottom:20, border:`1px dashed ${C.light}` }}>
        <p style={{ fontSize:13, fontWeight:700, color:C.green, margin:"0 0 10px" }}>{tt.addTitle}</p>
        <div style={{ display:"flex", gap:10, alignItems:"flex-end" }}>
          <input value={newName} onChange={e=>setNewName(e.target.value)} placeholder={tt.newName}
            style={{ ...inpS(), flex:1 }} onKeyDown={e=>e.key==="Enter"&&addTeacher()} />
          <button onClick={addTeacher}
            style={{ padding:"10px 20px", background:`linear-gradient(135deg,${C.green},${C.light})`, color:"#fff", border:"none", borderRadius:10, cursor:"pointer", fontWeight:700, fontSize:14, whiteSpace:"nowrap" }}>
            {tt.addBtn}
          </button>
        </div>
      </div>

      {/* ── Current teachers list with inline CRUD ── */}
      <div style={{ marginBottom:20 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12, flexWrap:"wrap", gap:8 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ fontSize:15, fontWeight:700, color:C.green }}>{tt.current}</span>
            <span style={{ background:C.pale, color:C.green, fontSize:11, fontWeight:700, padding:"2px 8px", borderRadius:20 }}>
              {settings.teachers.length}
            </span>
            <span style={{ fontSize:12, color:C.muted }}>{tt.sorted}</span>
          </div>
        </div>

        {settings.teachers.length===0
          ? <p style={{ color:"#94a3b8", fontSize:14, fontStyle:"italic" }}>{tt.empty}</p>
          : settings.teachers.map((name, idx) => (
            <div key={`${name}-${idx}`} style={{ marginBottom:6 }}>
              {editingIdx===idx ? (
                /* Inline edit */
                <div style={{ display:"flex", gap:8, alignItems:"center", background:"#fff8e1", border:"2px solid #f59e0b", borderRadius:10, padding:"8px 12px", flexWrap:"wrap" }}>
                  <input value={editName} onChange={e=>setEditName(e.target.value)}
                    style={{ ...inpS(), flex:1, minWidth:140, borderColor:"#f59e0b" }}
                    onKeyDown={e=>{ if(e.key==="Enter") saveEdit(); if(e.key==="Escape") setEditingIdx(null); }}
                    autoFocus />
                  <button onClick={saveEdit}
                    style={{ padding:"7px 12px", background:C.green, color:"#fff", border:"none", borderRadius:8, cursor:"pointer", fontWeight:700, fontSize:13 }}>
                    {tt.saveEdit}
                  </button>
                  <button onClick={()=>setEditingIdx(null)}
                    style={{ padding:"7px 12px", background:"#e2e8f0", color:C.text, border:"none", borderRadius:8, cursor:"pointer", fontSize:13 }}>
                    {tt.cancelEdit}
                  </button>
                </div>
              ) : (
                /* Read row */
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 14px", background:C.bg, borderRadius:10, border:`1px solid ${C.pale}` }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <span style={{ width:22, height:22, background:C.pale, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:C.green, flexShrink:0 }}>
                      {idx+1}
                    </span>
                    <span style={{ fontSize:14, fontWeight:600 }}>{name}</span>
                  </div>
                  <div style={{ display:"flex", gap:6 }}>
                    <button onClick={()=>startEdit(idx)}
                      style={{ padding:"5px 10px", background:"#fef9c3", color:"#854d0e", border:"1px solid #fde047", borderRadius:7, cursor:"pointer", fontSize:13, fontWeight:600 }}>
                      {tt.editLabel}
                    </button>
                    <button onClick={()=>setConfirmDel(idx)}
                      style={{ padding:"5px 10px", background:C.dangerBg, color:C.danger, border:`1px solid #fca5a5`, borderRadius:7, cursor:"pointer", fontSize:13, fontWeight:600 }}>
                      {tt.deleteLabel}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        }
      </div>

      {/* ── Bulk import (collapsible) ── */}
      <div style={{ borderTop:`2px dashed ${C.pale}`, paddingTop:16 }}>
        <button onClick={()=>setShowBulk(p=>!p)}
          style={{ background:"none", border:"none", cursor:"pointer", color:C.green, fontWeight:700, fontSize:14, padding:0, display:"flex", alignItems:"center", gap:6 }}>
          {tt.bulkTitle} {showBulk ? "▲" : "▼"}
        </button>
        {showBulk && (
          <div style={{ marginTop:12 }}>
            <textarea value={bulkText} onChange={e=>setBulkText(e.target.value)}
              placeholder={tt.placeholder}
              style={{ ...inpS(), minHeight:110, width:"100%", resize:"vertical", marginBottom:10 }} />
            <button onClick={saveBulk}
              style={{ padding:"10px 20px", background:`linear-gradient(135deg,${C.green},${C.light})`, color:"#fff", border:"none", borderRadius:10, cursor:"pointer", fontWeight:700, fontSize:14 }}>
              {bulkSaved ? tt.bulkSaved : tt.bulkSave}
            </button>
          </div>
        )}
      </div>

      {/* Delete confirm */}
      {confirmDel!==null && (
        <ModalBox onClose={()=>setConfirmDel(null)}>
          <p style={{ fontSize:16, marginBottom:20, lineHeight:1.6 }}>
            {tt.confirmDelete} <strong>"{settings.teachers[confirmDel]}"</strong>?
          </p>
          <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
            <Btn danger onClick={doDelete}>{tt.confirmDeleteBtn}</Btn>
            <Btn gray onClick={()=>setConfirmDel(null)}>{tt.confirmCancel}</Btn>
          </div>
        </ModalBox>
      )}
    </div>
  );
}

// ── Tip sub-tab — Live CRUD with instant preview ──────────────────────────────
function TipTab({ t, settings, setSettings }) {
  const tt = t.admin.tip;
  // local state mirrors settings.tipConfig for the inputs
  const [cfg, setCfg] = useState(() => ({...settings.tipConfig}));
  const [saved, setSaved] = useState(false);

  // sync local if settings changed from outside (e.g., reset)
  useEffect(() => { setCfg({...settings.tipConfig}); }, [settings.tipConfig]);

  const handleChange = (key, val) => {
    const next = {...cfg, [key]: val};
    setCfg(next);
  };

  const save = () => {
    const clean = { min:Number(cfg.min)||0, max:Number(cfg.max)||0, step:Number(cfg.step)||5 };
    // auto-fix: step must be > 0, max >= min
    if (clean.step < 1) clean.step = 1;
    if (clean.max < clean.min) clean.max = clean.min;
    setCfg(clean);
    setSettings(s => ({...s, tipConfig:clean}));
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  // live preview computed from local state
  const preview = [];
  const minN = Number(cfg.min)||0, maxN = Number(cfg.max)||0, stepN = Math.max(Number(cfg.step)||5, 1);
  for (let v = minN; v <= maxN; v += stepN) preview.push(v);
  if (!preview.includes(0)) preview.unshift(0);

  return (
    <div style={cardS()}>
      <h2 style={{ fontSize:17, fontWeight:700, color:C.green, marginTop:0, marginBottom:6 }}>{tt.title}</h2>
      <p style={{ fontSize:13, color:C.muted, marginBottom:20 }}>{tt.liveHint}</p>

      {/* Inputs in a visual grid */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(130px,1fr))", gap:16, marginBottom:20 }}>
        {[
          { key:"min", icon:"🔽", label: tt.min },
          { key:"max", icon:"🔼", label: tt.max },
          { key:"step", icon:"↕️", label: tt.step },
        ].map(({key, icon, label}) => (
          <div key={key} style={{ background:C.bg, borderRadius:12, padding:"14px 16px", border:`1px solid ${C.pale}` }}>
            <label style={{ ...lblS(), fontSize:13, display:"flex", alignItems:"center", gap:6 }}>
              <span>{icon}</span> {label}
            </label>
            <input
              type="number" min="0" value={cfg[key]}
              onChange={e => handleChange(key, e.target.value)}
              style={{ ...inpS(), fontSize:18, fontWeight:700, textAlign:"center", padding:"10px 8px" }}
            />
          </div>
        ))}
      </div>

      {/* Save button */}
      <button onClick={save}
        style={{ padding:"11px 28px", background:`linear-gradient(135deg,${C.green},${C.light})`, color:"#fff", border:"none", borderRadius:11, cursor:"pointer", fontWeight:800, fontSize:15, boxShadow:"0 4px 12px rgba(45,106,79,.3)", marginBottom:24 }}>
        {saved ? tt.saved : tt.save}
      </button>

      {/* Live preview */}
      <div style={{ borderTop:`2px dashed ${C.pale}`, paddingTop:18 }}>
        <p style={{ fontSize:13, fontWeight:700, color:C.green, marginBottom:12 }}>
          👁️ {tt.preview}:
        </p>
        {preview.length > 0 ? (
          <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
            {preview.map(v => (
              <span key={v}
                style={{ background: v===0 ? "#f1f5f9" : C.pale, color: v===0 ? C.muted : C.green, padding:"8px 18px", borderRadius:24, fontSize:14, fontWeight:700, border:`1.5px solid ${v===0 ? "#e2e8f0" : C.light}` }}>
                {v===0 ? (t.order.tipNone) : `${v}%`}
              </span>
            ))}
          </div>
        ) : (
          <p style={{ color:"#94a3b8", fontSize:13, fontStyle:"italic" }}>—</p>
        )}
      </div>
    </div>
  );
}

// ── Shared UI primitives ──────────────────────────────────────────────────────
function ModalBox({ children, onClose }) {
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.5)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:500, padding:16 }}>
      <div onClick={e => e.stopPropagation()} style={{ background:"#fff", borderRadius:20, padding:28, maxWidth:500, width:"100%", boxShadow:"0 8px 40px rgba(0,0,0,.22)" }}>
        {children}
      </div>
    </div>
  );
}

function Btn({ children, onClick, danger, gray, green }) {
  const bg = danger ? C.danger : gray ? "#e2e8f0" : `linear-gradient(135deg,${C.green} 0%,${C.light} 100%)`;
  const cl = gray ? C.text : "#fff";
  return (
    <button onClick={onClick} style={{ padding:"10px 20px", background:bg, color:cl, border:"none", borderRadius:10, cursor:"pointer", fontSize:14, fontWeight:700 }}>
      {children}
    </button>
  );
}