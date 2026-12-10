import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownUp,
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  Eye,
  Heart,
  Languages,
  LockKeyhole,
  Menu,
  MessageCircle,
  Moon,
  PackageSearch,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Trash2,
  X,
  Camera,
  Wifi,
  Video,
  Network,
  HardDrive,
  Settings2,
  DoorOpen,
  Cable,
  MapPin,
  Phone,
  Send,
  Wrench,
  CalendarDays,
  Bookmark,
  GitCompareArrows,
} from "lucide-react";
import {
  ALL_CATEGORY,
  CATEGORIES,
  CONNECTION_OPTIONS,
  DISCLAIMER,
  PRODUCTS,
  USAGE_OPTIONS,
  categoryForLanguage,
  connectionForLanguage,
  hasVerifiedProductEvidence,
  parseCatalogResponse,
  productForLanguage,
  usageForLanguage,
  type Product,
} from "./catalog";

type Lang = "ar" | "en";
type Theme = "light" | "dark" | "comfort";
const WA = "https://wa.me/966580429250";
const MAPS = "https://maps.app.goo.gl/H9Hk3vqyEokAHmLH6";
const AR = {
  brand: "دعم ڤيجن للأمن والسلامة",
  address: "الرياض، حي المونسية، شارع القناة",
  phone: "0580429250",
  hero: "أمانٌ يُبنى على تفاصيل صحيحة.",
  sub: "استكشف موديلات حقيقية موثقة، وافهم الفرق بينها، ثم أكد السعر والتوفر المناسبين مع فريق DAEM VISION في الرياض.",
  catalog: "استكشف الخيارات",
  consult: "ابدأ استشارتك",
  categories: "حلولنا",
  services: "خدماتنا",
  why: "معك خطوة بخطوة",
  contact: "تواصل معنا",
  shop: "الكتالوج",
  search: "ابحث بالاسم أو الفئة أو نوع الاتصال...",
  all: "كل الخيارات",
  favorites: "المفضلة",
  compare: "قارن",
  add: "أضف للسلة",
  details: "التفاصيل",
  request: "اطلب استفساراً",
  notStock: "خيارات استرشادية وليست إعلاناً عن مخزون متاح",
  noResults: "لا توجد نتائج مطابقة. جرّب تغيير البحث أو الفلاتر.",
  catalogLocalNotice:
    "الكتالوج المحلي متاح؛ تُعرض بياناته دون الحاجة إلى قاعدة بيانات.",
  catalogLoading: "جارٍ تحميل الكتالوج...",
  products: "موديلًا موثقًا",
  order: "طلب عبر واتساب",
  estimate: "اطلب استشارة",
  appointment: "طلب موعد مبدئي",
  cart: "سلة الاستفسار",
  empty: "لم تضف خيارات إلى السلة بعد.",
  note: "ملاحظات إضافية",
  send: "إرسال الطلب إلى واتساب",
  preliminary: "سيكون هذا طلباً مبدئياً؛ لا يتأكد إلا بعد رد المتجر.",
  close: "إغلاق",
  askAI: "اسأل DAEM AI",
  aiIntro: "دليل DAEM للموديلات الموثقة",
  aiWelcome:
    "هلا والله! أساعدك تختار من الموديلات الموثقة. قلّي وش المكان ووش ودّك تأمّنه، ونمشيها سوا. السعر والتوفر والضمان نأكدها من المتجر.",
  aiQuick: ["أبي كاميرا للبيت", "وش الفرق بين Wi‑Fi وIP؟", "عندكم قفل ذكي موثّق؟"],
  aiLocalNotice: "الدليل المحلي متاح؛ السعر والتوفر والضمان يؤكدها المتجر.",
  aiOfflineNotice: "تعذّر الاتصال بالخدمة؛ أساعدك الآن من الكتالوج المحلي.",
  aiPlaceholder: "قلّي وش تدور عليه...",
  sendQuestion: "إرسال",
  consultation: "مستشار الحلول",
  appointmentTitle: "اطلب معاينة أو خدمة",
  serviceType: "نوع الخدمة",
  date: "التاريخ المفضل",
  time: "الوقت المفضل",
  siteType: "نوع الموقع",
  description: "وصف الاحتياج أو المشكلة",
  mobile: "رقم التواصل",
  home: "منزل",
  shopSite: "محل",
  office: "مكتب",
  warehouse: "مستودع / منشأة",
  install: "تركيب",
  maintenance: "صيانة",
  upgrade: "تحديث نظام",
  smartLock: "تركيب قفل ذكي",
  intercom: "إنتركم أو جرس",
  other: "استشارة أخرى",
  step: "سؤال",
  place: "ما نوع المكان؟",
  inside: "أين تحتاج التغطية؟",
  points: "كم نقطة مراقبة تقريباً؟",
  remote: "هل تحتاج مشاهدة عن بُعد؟",
  internet: "ما وضع الإنترنت بالموقع؟",
  budget: "ما الميزانية التقريبية؟",
  installQ: "هل ترغب بخدمة التركيب؟",
  next: "التالي",
  back: "السابق",
  finish: "عرض ملخص الحل",
  summary: "ملخص احتياجك",
  notAppointment: "الطلب مبدئي وليس موعداً مؤكداً. سيتواصل المتجر للتأكيد.",
  admin: "الإدارة",
  adminHint: "لوحة الإدارة الآمنة",
  password: "كلمة مرور الإدارة",
  login: "دخول",
  logout: "خروج",
  setup: "حالة إعداد الإدارة",
  setupMsg:
    "أضف ADMIN_PASSWORD وSESSION_SECRET في بيئة Render، ثم إعداد Supabase قبل استخدام وظائف الإدارة.",
  save: "حفظ",
  delete: "حذف",
  requests: "الطلبات والمواعيد",
  dataSetup: "قاعدة البيانات غير مهيأة",
  noSecrets:
    "لم يتم إعداد بيانات الإدارة أو Supabase. لا توجد عمليات حفظ أو دخول وهمية.",
  select: "اختر...",
  sort: "الترتيب",
  relevance: "الملاءمة",
  az: "الاسم أ–ي",
  category: "الفئة",
  connection: "الاتصال",
  usage: "الاستخدام",
  company: "الجهة",
  theme: "المظهر",
  light: "فاتح",
  dark: "داكن",
  comfort: "مريح للعين",
  follow: "نساعدك من البداية",
  human: "استشارة مناسبة لاحتياجك الفعلي",
  introTitle: "خدمات أمنية متكاملة",
  servicesText:
    "تركيب وصيانة وتحديث أنظمة المراقبة والأقفال الذكية والإنتركم، للمنازل والمحلات والمنشآت.",
  notePrice: "السعر والموديل والمواصفات والتوفر تحتاج تأكيد المتجر",
  call: "اتصل بنا",
  whatsapp: "تواصل واتساب",
  productLabel: "صور ومعلومات الموديلات مرتبطة بمصادرها؛ الحقوق لأصحابها",
  model: "رقم الموديل",
  specs: "معلومات موثقة من المصدر",
  source: "صفحة الشركة المصنّعة",
  imageRights: "حقوق الصورة",
  verified: "موديل موثق",
  imageUnavailable: "لم تتوفر صورة موثقة لهذا الموديل",
};
const EN: typeof AR = {
  ...AR,
  brand: "Daem Vision Security & Safety",
  address: "Al Qana Street, Al Munsiyah, Riyadh",
  hero: "Security built on details you can verify.",
  sub: "Explore real, documented models, understand their differences, then confirm pricing and availability with the DAEM VISION team in Riyadh.",
  catalog: "Explore options",
  consult: "Start a consultation",
  categories: "Solutions",
  services: "Services",
  why: "Here at every step",
  contact: "Contact",
  shop: "Catalog",
  search: "Search by name, category, or connection...",
  all: "All options",
  favorites: "Favorites",
  compare: "Compare",
  add: "Add to inquiry",
  details: "Details",
  request: "Ask about this option",
  notStock: "Advisory options, not a claim of available stock",
  noResults: "No matching options. Try different search terms or filters.",
  catalogLocalNotice:
    "The local catalog is available without a database connection.",
  catalogLoading: "Loading catalog...",
  products: "verified models",
  order: "Request via WhatsApp",
  estimate: "Get advice",
  appointment: "Preliminary appointment request",
  cart: "Inquiry list",
  empty: "No options added yet.",
  note: "Additional notes",
  send: "Send request to WhatsApp",
  preliminary:
    "This is a preliminary request; it is not confirmed until the store replies.",
  close: "Close",
  askAI: "Ask DAEM AI",
  aiIntro: "A friendly guide to documented models",
  aiWelcome:
    "Hey! I can help you explore documented models. Tell me what space you’re securing and what you need—we’ll figure out the next step together. Prices, stock, and warranty need store confirmation.",
  aiQuick: ["I need a camera for home", "Wi‑Fi vs IP?", "Any verified smart locks?"],
  aiLocalNotice: "The local guide is active; please confirm price, stock, and warranty with the store.",
  aiOfflineNotice: "I can’t reach the service right now, so I’ll use the local catalog guide.",
  aiPlaceholder: "Tell me what you’re looking for...",
  sendQuestion: "Send",
  consultation: "Solution finder",
  appointmentTitle: "Request a visit or service",
  serviceType: "Service type",
  date: "Preferred date",
  time: "Preferred time",
  siteType: "Site type",
  description: "Describe your need",
  mobile: "Contact phone",
  home: "Home",
  shopSite: "Shop",
  office: "Office",
  warehouse: "Facility / warehouse",
  install: "Installation",
  maintenance: "Maintenance",
  upgrade: "System upgrade",
  smartLock: "Smart lock",
  intercom: "Intercom or doorbell",
  other: "Other advice",
  step: "Question",
  place: "What kind of place?",
  inside: "Where is coverage needed?",
  points: "Approximate camera points?",
  remote: "Remote viewing needed?",
  internet: "Internet at site?",
  budget: "Approximate budget?",
  installQ: "Would you like installation?",
  next: "Next",
  back: "Back",
  finish: "View recommendation",
  summary: "Needs summary",
  notAppointment:
    "Preliminary request, not a confirmed appointment. The store will follow up.",
  admin: "Admin",
  adminHint: "Secure administration",
  password: "Admin password",
  login: "Sign in",
  logout: "Sign out",
  setup: "Admin setup",
  setupMsg:
    "Set ADMIN_PASSWORD and SESSION_SECRET on Render, then configure Supabase to enable admin functions.",
  save: "Save",
  delete: "Delete",
  requests: "Requests & appointments",
  dataSetup: "Database not configured",
  noSecrets:
    "Admin credentials or Supabase are not configured. No fake sign-in or save is available.",
  select: "Select...",
  sort: "Sort",
  relevance: "Relevance",
  az: "Name A–Z",
  category: "Category",
  connection: "Connection",
  usage: "Use",
  company: "Provider",
  theme: "Appearance",
  light: "Light",
  dark: "Dark",
  comfort: "Comfort",
  follow: "We guide you from the start",
  human: "Advice based on your actual needs",
  introTitle: "Complete security services",
  servicesText:
    "Installation, maintenance, and upgrades for surveillance, smart locks, and intercoms at homes, shops, and facilities.",
  notePrice:
    "Price, model, specifications, and availability require store confirmation",
  call: "Call us",
  whatsapp: "WhatsApp",
  productLabel:
    "Product images and facts link to their sources; copyright remains with owners",
  model: "Model number",
  specs: "Source-verified information",
  source: "Manufacturer page",
  imageRights: "Image rights",
  verified: "Model verified",
  imageUnavailable: "No verified product photo is available",
};
const tFor = (lang: Lang) => (lang === "ar" ? AR : EN);
function wa(text: string) {
  return `${WA}?text=${encodeURIComponent(text)}`;
}
function Artwork({ kind }: { kind: string }) {
  const Icon =
    kind === "wifi"
      ? Wifi
      : kind === "network"
        ? Network
        : kind === "storage"
          ? HardDrive
          : kind === "lock"
            ? LockKeyhole
            : kind === "bell"
              ? Bell
              : kind === "intercom"
                ? DoorOpen
                : kind === "access"
                  ? ShieldCheck
                  : kind === "recorder"
                    ? Video
                    : kind === "tools"
                      ? Wrench
                      : kind === "outdoor"
                        ? Eye
                        : Camera;
  return (
    <div className={`artwork art-${kind}`} aria-label="Illustration">
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="art-grid" />
      <div className="art-icon">
        <Icon size={45} strokeWidth={1.25} />
      </div>
      <span className="art-dot" />
    </div>
  );
}
function ProductVisual({
  product,
  className = "",
  lang = "ar",
}: {
  product: Product;
  className?: string;
  lang?: Lang;
}) {
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <div className={`product-visual ${className}`}>
      <Artwork kind={product.icon} />
      {product.image && !imageFailed ? (
        <img
          className="product-real-image"
          src={product.image}
          alt={`${product.company} ${product.model}`}
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span className="image-unavailable">
          {lang === "ar" ? AR.imageUnavailable : EN.imageUnavailable}
        </span>
      )}
    </div>
  );
}
function App() {
  const [lang, setLang] = useState<Lang>(() =>
      localStorage.getItem("dv-lang") === "en" ? "en" : "ar"
    ),
    [theme, setTheme] = useState<Theme>(
      () => (localStorage.getItem("dv-theme") as Theme) || "light"
    );
  const t = tFor(lang);
  const [catalogProducts, setCatalogProducts] = useState<Product[]>(PRODUCTS),
    [catalogSource, setCatalogSource] = useState<"static" | "supabase">(
      "static"
    ),
    [catalogLoading, setCatalogLoading] = useState(true);
  const [path, setPath] = useState(location.pathname),
    [mobileNav, setMobileNav] = useState(false),
    [query, setQuery] = useState(""),
    [category, setCategory] = useState(ALL_CATEGORY),
    [sort, setSort] = useState("relevance"),
    [connection, setConnection] = useState(""),
    [useFilter, setUseFilter] = useState("");
  const [favorites, setFavorites] = useState<string[]>(() =>
      JSON.parse(localStorage.getItem("dv-faves") || "[]")
    ),
    [compare, setCompare] = useState<string[]>([]),
    [cart, setCart] = useState<{ id: string; qty: number }[]>(() =>
      JSON.parse(localStorage.getItem("dv-cart") || "[]")
    ),
    [cartOpen, setCartOpen] = useState(false),
    [cartNote, setCartNote] = useState(""),
    [selected, setSelected] = useState<Product | null>(null);
  const [chatOpen, setChatOpen] = useState(false),
    [chatText, setChatText] = useState(""),
    [chatBusy, setChatBusy] = useState(false),
    [chat, setChat] = useState<{ who: "ai" | "user"; text: string }[]>([]),
    [aiNotice, setAiNotice] = useState("");
  const [consultOpen, setConsultOpen] = useState(false),
    [consultStep, setConsultStep] = useState(0),
    [answers, setAnswers] = useState<Record<string, string>>({}),
    [consultSummary, setConsultSummary] = useState(false);
  const [appointmentOpen, setAppointmentOpen] = useState(false),
    [adminState, setAdminState] = useState<
      "checking" | "setup" | "login" | "ready"
    >("checking"),
    [adminMsg, setAdminMsg] = useState(""),
    [adminPassword, setAdminPassword] = useState(""),
    [adminData, setAdminData] = useState<{
      products: Product[];
      requests: any[];
    }>({ products: [], requests: [] });
  const emptyProduct = {
    name: "",
    company: "خيارات استرشادية",
    model: "يُحدد بعد معرفة الاحتياج",
    category: "كاميرات داخلية",
    connection: "",
    usage: "",
    description: "",
  };
  const [adminDraft, setAdminDraft] = useState<any>(emptyProduct);
  const [adminEditing, setAdminEditing] = useState<string | null>(null);
  useEffect(() => {
    let mounted = true;
    fetch("/api/products")
      .then(response => {
        if (!response.ok) throw new Error("Catalog request failed");
        return response.json();
      })
      .then(data => {
        const parsed = parseCatalogResponse(data);
        if (!parsed) throw new Error("Invalid catalog response");
        if (mounted) {
          setCatalogProducts(parsed.products);
          setCatalogSource(parsed.source);
          const productIds = new Set(
            parsed.products.filter(hasVerifiedProductEvidence).map(product => product.id)
          );
          setCart(current => current.filter(item => productIds.has(item.id)));
          setFavorites(current => current.filter(id => productIds.has(id)));
        }
      })
      .catch(() => {
        if (mounted) {
          setCatalogProducts(PRODUCTS);
          setCatalogSource("static");
          const productIds = new Set(
            PRODUCTS.filter(hasVerifiedProductEvidence).map(product => product.id)
          );
          setCart(current => current.filter(item => productIds.has(item.id)));
          setFavorites(current => current.filter(id => productIds.has(id)));
        }
      })
      .finally(() => {
        if (mounted) setCatalogLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("dv-lang", lang);
    localStorage.setItem("dv-theme", theme);
  }, [lang, theme]);
  useEffect(() => {
    localStorage.setItem("dv-faves", JSON.stringify(favorites));
  }, [favorites]);
  useEffect(() => {
    localStorage.setItem("dv-cart", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    const onPop = () => setPath(location.pathname);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => {
    if (path === "/admin") void checkAdmin();
  }, [path]);
  const go = (to: string) => {
    history.pushState({}, "", to);
    setPath(to);
    setMobileNav(false);
    window.scrollTo(0, 0);
  };
  const catalog = useMemo(() => {
    let list = catalogProducts
      .filter(hasVerifiedProductEvidence)
      .filter(p => category === ALL_CATEGORY || p.category === category)
      .filter(p => {
        if (!query) return true;
        const view = productForLanguage(p, lang);
        return [
          view.name,
          view.company,
          view.model,
          categoryForLanguage(view.category, lang),
          view.connection,
          view.usage,
        ].some(x => x.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
      })
      .filter(
        p =>
          !connection ||
          productForLanguage(p, lang)
            .connection.toLocaleLowerCase()
            .includes(
              connectionForLanguage(connection, lang).toLocaleLowerCase()
            )
      )
      .filter(
        p =>
          !useFilter ||
          productForLanguage(p, lang)
            .usage.toLocaleLowerCase()
            .includes(usageForLanguage(useFilter, lang).toLocaleLowerCase())
      );
    if (sort === "az")
      list = [...list].sort((a, b) =>
        productForLanguage(a, lang).name.localeCompare(
          productForLanguage(b, lang).name,
          lang === "ar" ? "ar" : "en"
        )
      );
    return list;
  }, [catalogProducts, lang, query, category, sort, connection, useFilter]);
  const favoriteProducts = catalogProducts.filter(
    p => hasVerifiedProductEvidence(p) && favorites.includes(p.id)
  );
  const categoryOptions = [
    ...new Set([
      ...CATEGORIES.slice(1),
      ...catalogProducts.filter(hasVerifiedProductEvidence).map(p => p.category),
    ]),
  ];
  const toggleFav = (id: string) =>
    setFavorites(s => (s.includes(id) ? s.filter(x => x !== id) : [...s, id]));
  const toggleCompare = (id: string) =>
    setCompare(s =>
      s.includes(id) ? s.filter(x => x !== id) : s.length >= 4 ? s : [...s, id]
    );
  const addCart = (id: string) =>
    setCart(s => {
      const item = s.find(x => x.id === id);
      return item
        ? s.map(x => (x.id === id ? { ...x, qty: x.qty + 1 } : x))
        : [...s, { id, qty: 1 }];
    });
  const orderText = (extra = "") => {
    const rows = cart
      .map(x => {
        const p =
          catalogProducts.find(y => y.id === x.id) ||
          PRODUCTS.find(y => y.id === x.id)!;
        return `• ${p.name} (${p.model}) | الفئة: ${p.category} | الكمية: ${x.qty}\n  ${DISCLAIMER}`;
      })
      .join("\n");
    return `السلام عليكم، أرغب بالاستفسار عن الخيارات التالية من DAEM VISION:\n${rows || "(لا توجد منتجات محددة)"}\n\nملاحظات: ${cartNote || "لا يوجد"}\n${extra}\n\nالطلب مبدئي ويحتاج تأكيد المتجر.`;
  };
  const askAI = async () => {
    if (!chatText.trim() || chatBusy) return;
    const question = chatText.trim();
    setChat(s => [...s, { who: "user", text: question }]);
    setChatText("");
    setChatBusy(true);
    try {
      const r = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: question,
          lang,
          history: chat.slice(-8),
        }),
      });
      const data = await r.json();
      if (data.reply) {
        setChat(s => [...s, { who: "ai", text: data.reply }]);
        setAiNotice(
          data.mode === "local" ? data.setupMessage || t.aiLocalNotice : ""
        );
      } else throw new Error(data.error || "تعذر الاتصال");
    } catch {
      setChat(s => [
        ...s,
        {
          who: "ai",
          text: localAnswer(question, lang, [
            ...chat,
            { who: "user", text: question },
          ]),
        },
      ]);
      setAiNotice(t.aiOfflineNotice);
    } finally {
      setChatBusy(false);
    }
  };
  const localAnswer = (
    q: string,
    l: Lang,
    history: { who: "ai" | "user"; text: string }[] = []
  ) => {
    const query = q
      .toLocaleLowerCase()
      .normalize("NFKC")
      .replace(/[\u064B-\u065F\u0670]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .trim()
      .replace(/[.!?؟،؛,]+/g, " ");
    const previous = history
      .filter(turn => turn.who === "user")
      .slice(-4)
      .map(turn => turn.text.toLocaleLowerCase())
      .join(" ");
    const greeting = /^(السلام عليكم(?: ورحمه الله(?: وبركاته)?)?|وعليكم السلام(?: ورحمه الله(?: وبركاته)?)?|هلا(?: والله)?|مرحبا|اهلا|صباح الخير|مساء الخير|hi|hello|hey)[\s ]*$/i.test(query);
    if (greeting)
      return l === "en"
        ? "Hello! How can I help you today? Tell me what you’re looking to secure."
        : "وعليكم السلام ورحمة الله، هلا والله! وش أقدر أساعدك فيه؟";
    if (/^(شكرا|مشكور|يعطيك العافيه|thanks|thank you)[\s ]*$/i.test(query))
      return l === "en" ? "You’re welcome—happy to help." : "العفو، بالخدمة!";

    const cameraDetailFollowUp = /(التصوير|تصوير|الصورة|بالليل|ليلي|الرؤية الليلية|الاضاءة|التغطية|low light|night vision|night|image quality|resolution|zoom|infrared|does it|how does it|can it|its)/i.test(query);
    const unrelatedRequest = /(العنوان|عنوانكم|موقع المتجر|رقم الهاتف|ساعات العمل|address|location|phone number|opening hours|contact details)/i.test(query);
    const isFollowUp = !unrelatedRequest && (
      cameraDetailFollowUp ||
      /^(طيب|تمام|ممتاز|وش رايك|ايش رايك|وش تنصح|وش الافضل|ايش الافضل|انسب خيار|والخيار الثاني|والثاني|وهذي|وهذا|داخل|خارج|بالخارج|برا|بره|outside|inside|indoor|outdoor|and|what about|how about|which one|tell me more|more on|how much|is it available|كم سعرها|متوفر|can you explain)(?:\s|$)/.test(query)
    );
    const allContext = isFollowUp ? `${query} ${previous}` : query;
    const asksPrice = /(كم سعر|سعر|بكم|price|how much|cost|متوفر|موجود|stock|available|ضمان|warranty)/i.test(query);
    if (asksPrice)
      return l === "en"
        ? "I don’t have confirmed price, stock, or warranty details, so I don’t want to guess. Share the model name and I can help with its documented information."
        : "ما عندي سعر أو توفر أو ضمان مؤكد، وما أبي أخمّن عليك. أرسل اسم الموديل وأساعدك بالمعلومات الموثقة عنه.";

    const terms = l === "en"
      ? ["camera", "cameras", "surveillance", "intercom", "doorbell", "lock"]
      : ["كاميرا", "كاميرات", "مراقبة", "انتركم", "انتركوم", "جرس", "قفل", "اقفال"];
    const requestedTerms = terms.filter(term => allContext.includes(term));
    const askedCamera = requestedTerms.some(term => ["camera", "cameras", "surveillance", "كاميرا", "كاميرات", "مراقبة"].includes(term));
    const askedLock = requestedTerms.some(term => term === "lock" || term === "قفل" || term === "اقفال");
    if (askedCamera && /(التصوير|تصوير|بالليل|ليلي|الرؤية الليلية|low light|night vision|night)/i.test(query))
      return l === "en"
        ? "Low-light performance depends on the exact camera model, and I don’t want to assume a feature from the category alone. Which model are you looking at?"
        : "التصوير بالليل يعتمد على موديل الكاميرا نفسه، وما ودي أفترض ميزة من اسم الفئة بس. أي موديل تقصد؟";
    const found = catalogProducts
      .filter(hasVerifiedProductEvidence)
      .filter(product => {
        const view = productForLanguage(product, l);
        const searchable = [view.name, view.model, view.category].join(" ").toLocaleLowerCase();
        return (
          (query.length > 3 && searchable.includes(query)) ||
          requestedTerms.some(term => searchable.includes(term))
        );
      })
      .slice(0, 3)
      .map(product => productForLanguage(product, l));
    if (askedLock && !found.length)
      return l === "en"
        ? "I don’t currently have a source-verified smart-lock model to recommend, and I don’t want to make one up."
        : "ما عندي حاليًا موديل قفل ذكي موثّق أقدر أوصي فيه، وما ودي أختلق لك.";
    if (found.length)
      return l === "en"
        ? `These documented models may be relevant: ${found.map(product => `${product.name} (${product.model})`).join(", ")}. Price, stock, warranty, and installation fit need store confirmation. What kind of place is it?`
        : `من الموديلات الموثقة، ممكن تناسبك: ${found.map(product => `${product.name} (${product.model})`).join("، ")}. السعر والتوفر والضمان وملاءمة التركيب يؤكدها المتجر. المكان بيت ولا محل؟`;
    return l === "en"
      ? "Sure, I can help you narrow it down. Are you looking at cameras, an intercom/doorbell, or another security need?"
      : "أكيد أساعدك. تدور كاميرات، إنتركم/جرس، ولا عندك احتياج أمني ثاني؟ قلّي وش المكان ونمشيها خطوة خطوة.";
  };
  const questions = [
    {
      key: "place",
      label: t.place,
      options: [t.home, t.shopSite, t.office, t.warehouse],
    },
    {
      key: "inside",
      label: t.inside,
      options: [
        lang === "ar" ? "داخلي" : "Indoor",
        lang === "ar" ? "خارجي" : "Outdoor",
        lang === "ar" ? "الاثنان" : "Both",
        lang === "ar" ? "غير متأكد" : "Not sure",
      ],
    },
    {
      key: "points",
      label: t.points,
      options: [
        "1–2",
        "3–5",
        "6–10",
        lang === "ar" ? "أكثر من 10" : "More than 10",
        lang === "ar" ? "غير متأكد" : "Not sure",
      ],
    },
    {
      key: "remote",
      label: t.remote,
      options: [
        lang === "ar" ? "نعم" : "Yes",
        lang === "ar" ? "لا" : "No",
        lang === "ar" ? "غير متأكد" : "Not sure",
      ],
    },
    {
      key: "internet",
      label: t.internet,
      options: [
        lang === "ar" ? "متوفر" : "Available",
        lang === "ar" ? "غير متوفر" : "Not available",
        lang === "ar" ? "غير متأكد" : "Not sure",
      ],
    },
    {
      key: "budget",
      label: t.budget,
      options: [
        lang === "ar" ? "محدودة" : "Limited",
        lang === "ar" ? "متوسطة" : "Moderate",
        lang === "ar" ? "مرنة" : "Flexible",
        lang === "ar" ? "أفضل الاستفسار" : "Prefer to discuss",
      ],
    },
    {
      key: "install",
      label: t.installQ,
      options: [
        lang === "ar" ? "نعم" : "Yes",
        lang === "ar" ? "لا" : "No",
        lang === "ar" ? "بعد المعاينة" : "After site visit",
      ],
    },
  ];
  const consultationMessage = () =>
    `طلب استشارة مبدئي — DAEM VISION\nنوع المكان: ${answers.place || "غير محدد"}\nالموقع: ${answers.inside || "غير محدد"}\nعدد النقاط: ${answers.points || "غير محدد"}\nمشاهدة عن بعد: ${answers.remote || "غير محدد"}\nالإنترنت: ${answers.internet || "غير محدد"}\nالميزانية: ${answers.budget || "غير محدد"}\nالتركيب: ${answers.install || "غير محدد"}\nالفئات المقترحة للاستفسار: كاميرات داخلية/خارجية، كاميرات IP أو Wi‑Fi، مسجل DVR/NVR، تخزين وشبكات وفق المعاينة.\nملاحظة: خيارات استرشادية فقط؛ السعر والمواصفات والتوفر تحتاج تأكيد المتجر.`;
  async function checkAdmin() {
    setAdminState("checking");
    try {
      const r = await fetch("/api/admin/requests");
      if (r.status === 401) {
        const d = await r.json().catch(() => ({}));
        setAdminState(d.configured === false ? "setup" : "login");
      } else if (r.ok) {
        const requests = await r.json();
        const pr = await fetch("/api/admin/products");
        if (!pr.ok) {
          setAdminState("setup");
          return;
        }
        const products = await pr.json();
        setAdminState("ready");
        setAdminData({
          products: products.products || [],
          requests: requests.requests || [],
        });
      } else setAdminState("setup");
    } catch {
      setAdminState("setup");
    }
  }
  async function adminLogin(e: React.FormEvent) {
    e.preventDefault();
    setAdminMsg("");
    try {
      const r = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: adminPassword }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || t.noSecrets);
      setAdminState("ready");
      setAdminPassword("");
      void checkAdmin();
    } catch (e) {
      setAdminMsg(e instanceof Error ? e.message : t.noSecrets);
    }
  }
  async function saveAdminProduct(e: React.FormEvent) {
    e.preventDefault();
    setAdminMsg("");
    try {
      const url = adminEditing
        ? `/api/admin/products?id=${encodeURIComponent(adminEditing)}`
        : "/api/admin/products";
      const r = await fetch(url, {
        method: adminEditing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(adminDraft),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "تعذر حفظ المنتج");
      setAdminDraft(emptyProduct);
      setAdminEditing(null);
      await checkAdmin();
    } catch (e) {
      setAdminMsg(e instanceof Error ? e.message : "تعذر حفظ المنتج");
    }
  }
  const header = (
    <header className="site-header">
      <a
        className="brand"
        href="/"
        onClick={e => {
          e.preventDefault();
          go("/");
        }}
      >
        <img
          src="/images/daem-vision.jpg"
          alt={lang === "ar" ? "الشعار الأصلي لدايم ڤيجن" : "Original DAEM VISION logo"}
        />
        <span>
          <b>DAEM VISION</b>
          <small>{t.brand}</small>
        </span>
      </a>
      <nav className={mobileNav ? "main-nav open" : "main-nav"}>
        <a href="#solutions" onClick={() => setMobileNav(false)}>
          {t.categories}
        </a>
        <a href="#catalog" onClick={() => setMobileNav(false)}>
          {t.shop}
        </a>
        <a href="#services" onClick={() => setMobileNav(false)}>
          {t.services}
        </a>
        <button
          className="nav-link"
          onClick={() => {
            setConsultOpen(true);
            setMobileNav(false);
          }}
        >
          {t.consultation}
        </button>
        <a href="#contact" onClick={() => setMobileNav(false)}>
          {t.contact}
        </a>
      </nav>
      <div className="header-actions">
        <button
          className="icon-btn"
          aria-label={t.theme}
          title={t.theme}
          onClick={() =>
            setTheme(x =>
              x === "light" ? "dark" : x === "dark" ? "comfort" : "light"
            )
          }
        >
          {theme === "dark" ? (
            <Moon size={18} />
          ) : theme === "comfort" ? (
            <Eye size={18} />
          ) : (
            <Sun size={18} />
          )}
        </button>
        <button
          className="lang-btn"
          onClick={() => setLang(l => (l === "ar" ? "en" : "ar"))}
        >
          <Languages size={17} />
          {lang === "ar" ? "EN" : "عربي"}
        </button>
        <button
          className="icon-btn cart-short"
          aria-label={t.cart}
          onClick={() => setCartOpen(true)}
        >
          <ShoppingBag size={18} />
          <span>{cart.reduce((a, x) => a + x.qty, 0)}</span>
        </button>
        <button
          className="menu-btn"
          onClick={() => setMobileNav(x => !x)}
          aria-label="Menu"
        >
          {mobileNav ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
  if (path === "/admin")
    return (
      <div className="app-shell" data-theme={theme}>
        {header}
        <main className="admin-page">
          <div className="section-kicker">
            <ShieldCheck size={15} />
            {t.adminHint}
          </div>
          <h1>{t.admin}</h1>
          <p className="muted">
            {adminState === "checking"
              ? "..."
              : adminState === "setup"
                ? t.setupMsg
                : t.dataSetup}
          </p>
          {adminState === "checking" && <div className="loader">{t.admin}</div>}
          {adminState === "setup" && (
            <div className="notice">
              <CircleHelp />
              {t.noSecrets}
            </div>
          )}
          {adminState === "login" && (
            <form className="admin-form" onSubmit={adminLogin}>
              <label>
                {t.password}
                <input
                  type="password"
                  autoComplete="current-password"
                  value={adminPassword}
                  onChange={e => setAdminPassword(e.target.value)}
                  required
                />
              </label>
              <button className="btn btn-primary" type="submit">
                {t.login}
                <ArrowRight size={16} />
              </button>
              {adminMsg && <p className="error">{adminMsg}</p>}
            </form>
          )}
          {adminState === "ready" && (
            <>
              <div className="notice success">
                <Check />
                {t.dataSetup}: {adminData.products.length} {t.products}
              </div>
              <section>
                <h2>{t.shop}</h2>
                <form
                  className="admin-product-form"
                  onSubmit={saveAdminProduct}
                >
                  <div className="admin-form-grid">
                    {(
                      [
                        ["name", "اسم الخيار"],
                        ["company", "الشركة / الجهة"],
                        ["model", "الموديل"],
                        ["category", "الفئة"],
                        ["connection", "الاتصال"],
                        ["usage", "الاستخدام"],
                      ] as [string, string][]
                    ).map(([key, label]) => (
                      <label key={key}>
                        {label}
                        <input
                          required={key === "name" || key === "category"}
                          value={adminDraft[key] || ""}
                          onChange={e =>
                            setAdminDraft((v: any) => ({
                              ...v,
                              [key]: e.target.value,
                            }))
                          }
                        />
                      </label>
                    ))}
                  </div>
                  <label>
                    الوصف
                    <textarea
                      rows={2}
                      value={adminDraft.description || ""}
                      onChange={e =>
                        setAdminDraft((v: any) => ({
                          ...v,
                          description: e.target.value,
                        }))
                      }
                    />
                  </label>
                  <div className="modal-actions">
                    <button
                      className="btn btn-quiet"
                      type="button"
                      onClick={() => {
                        setAdminDraft(emptyProduct);
                        setAdminEditing(null);
                      }}
                    >
                      إلغاء
                    </button>
                    <button className="btn btn-primary" type="submit">
                      {adminEditing ? "تحديث الخيار" : "إضافة خيار"}
                    </button>
                  </div>
                  {adminMsg && <p className="error">{adminMsg}</p>}
                </form>
                <div className="admin-products">
                  {adminData.products.map((p: any) => (
                    <div className="admin-row" key={p.id}>
                      <span>
                        {p.name} <small>{p.category}</small>
                      </span>
                      <div className="admin-row-actions">
                        <button
                          className="btn btn-quiet"
                          onClick={() => {
                            setAdminDraft({ ...emptyProduct, ...p });
                            setAdminEditing(p.id);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                        >
                          تعديل
                        </button>
                        <button
                          className="btn btn-quiet"
                          onClick={async () => {
                            if (confirm(t.delete + "?")) {
                              const r = await fetch(
                                `/api/admin/products?id=${encodeURIComponent(p.id)}`,
                                { method: "DELETE" }
                              );
                              if (r.ok) await checkAdmin();
                              else setAdminMsg("تعذر الحذف");
                            }
                          }}
                        >
                          <Trash2 size={15} />
                          {t.delete}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <h2>{t.requests}</h2>
                {adminData.requests.map((r: any) => (
                  <article className="admin-request" key={r.id}>
                    <pre className="request-row">
                      {JSON.stringify(r, null, 2)}
                    </pre>
                    <div className="admin-row-actions">
                      <select
                        aria-label="الحالة"
                        value={r.status || "new"}
                        onChange={async e => {
                          const response = await fetch(
                            `/api/admin/requests?id=${encodeURIComponent(r.id)}`,
                            {
                              method: "PATCH",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ status: e.target.value }),
                            }
                          );
                          if (response.ok) await checkAdmin();
                        }}
                      >
                        {["new", "contacted", "confirmed", "closed"].map(
                          status => (
                            <option key={status}>{status}</option>
                          )
                        )}
                      </select>
                      <button
                        className="btn btn-quiet"
                        onClick={async () => {
                          if (confirm(t.delete + "?")) {
                            const response = await fetch(
                              `/api/admin/requests?id=${encodeURIComponent(r.id)}`,
                              { method: "DELETE" }
                            );
                            if (response.ok) await checkAdmin();
                          }
                        }}
                      >
                        <Trash2 size={15} />
                        {t.delete}
                      </button>
                    </div>
                  </article>
                ))}
              </section>
              <button
                className="btn btn-outline"
                onClick={async () => {
                  await fetch("/api/admin/logout", { method: "POST" });
                  setAdminState("login");
                }}
              >
                {t.logout}
              </button>
            </>
          )}
        </main>
        <Footer t={t} />
      </div>
    );
  return (
    <div className="app-shell" data-theme={theme}>
      {header}
      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="pulse" />
              {lang === "ar"
                ? "حلول الأمن والسلامة في الرياض"
                : "Security & safety solutions in Riyadh"}
            </div>
            <h1>
              {t.hero.split(" ").slice(0, 2).join(" ")}
              <br />
              <em>{t.hero.split(" ").slice(2).join(" ")}</em>
            </h1>
            <p>{t.sub}</p>
            <div className="hero-buttons">
              <a className="btn btn-primary" href="#catalog">
                {t.catalog}
                <ArrowLeft size={17} />
              </a>
              <button
                className="btn btn-outline"
                onClick={() => setConsultOpen(true)}
              >
                <Sparkles size={17} />
                {t.consult}
              </button>
            </div>
            <div className="hero-proof">
              <span>
                <ShieldCheck size={17} />
                {t.human}
              </span>
              <span>
                <MapPin size={17} />
                {lang === "ar" ? "الرياض" : "Riyadh"}
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-ring ring-a" />
            <div className="hero-ring ring-b" />
            <div className="hero-panel">
              <img
                src="/images/daem-vision.jpg"
                alt={lang === "ar" ? "شعار DAEM VISION الأصلي" : "Original DAEM VISION logo"}
              />
              <div className="scanline" />
              <div className="hero-caption">
                <span className="live-dot" /> DAEM VISION{" "}
                <small>SMART SECURITY · RIYADH</small>
              </div>
            </div>
            <div className="floating-note note-top">
              <ShieldCheck />
              <span>
                {lang === "ar"
                  ? "حلول على مقاس احتياجك"
                  : "Solutions shaped to your needs"}
              </span>
            </div>
            <div className="floating-note note-bottom">
              <Eye />
              <span>
                {lang === "ar"
                  ? "اختيار واضح، دون وعود غير مؤكدة"
                  : "Clear advice, no unsupported claims"}
              </span>
            </div>
            <div className="visual-coords">
              24° 49′ 12.0″ N <i />
              46° 45′ 39.6″ E
            </div>
          </div>
        </section>
        <div className="trust-strip">
          <div>
            <span>01</span>
            <b>{lang === "ar" ? "استشارة مبدئية" : "Initial consultation"}</b>
          </div>
          <div>
            <span>02</span>
            <b>{lang === "ar" ? "اختيار الفئات" : "Category selection"}</b>
          </div>
          <div>
            <span>03</span>
            <b>
              {lang === "ar"
                ? "معاينة وتركيب عند الطلب"
                : "Site visit & installation"}
            </b>
          </div>
          <div>
            <span>04</span>
            <b>
              {lang === "ar"
                ? "تأكيد التفاصيل مع المتجر"
                : "Confirm details with store"}
            </b>
          </div>
        </div>
        <section className="section solutions" id="solutions">
          <div className="section-heading">
            <div>
              <div className="section-kicker">
                {t.categories} <span> / 01</span>
              </div>
              <h2>
                {lang === "ar"
                  ? "منزل، محل، أو منشأة."
                  : "Home, shop, or facility."}
                <br />
                <em>
                  {lang === "ar"
                    ? "لكل مكان حل مناسب."
                    : "A considered solution for each."}
                </em>
              </h2>
            </div>
            <p>
              {lang === "ar"
                ? "نبدأ بفهم المكان والاستخدام، ثم نساعدك على استكشاف الفئات والخيارات المناسبة."
                : "We start by understanding your space and use, then help you explore the right categories."}
            </p>
          </div>
          <div className="solution-grid">
            <button
              onClick={() => {
                setCategory("كاميرات المراقبة");
                document
                  .getElementById("catalog")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="solution-card solution-teal"
            >
              <span className="solution-num">01 / CAMERAS</span>
              <Camera size={28} />
              <h3>{lang === "ar" ? "كاميرات المراقبة" : "Security cameras"}</h3>
              <p>
                {lang === "ar"
                  ? "استكشف الموديلات الشبكية واللاسلكية وغيرها، وراجع بيانات كل موديل من مصدره."
                  : "Explore networked, wireless, and other models with details linked to their sources."}
              </p>
              <ArrowUpLeft className="solution-arrow" />
            </button>
            <button
              onClick={() => {
                setCategory("الأجراس والإنتركم");
                document
                  .getElementById("catalog")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="solution-card"
            >
              <span className="solution-num">02 / ENTRY</span>
              <Bell size={28} />
              <h3>{lang === "ar" ? "الأجراس والإنتركم" : "Doorbells & intercoms"}</h3>
              <p>
                {lang === "ar"
                  ? "موديلات للأبواب والمداخل؛ تأكد من التوصيلات والتوافق مع المتجر."
                  : "Options for doors and entrances; confirm wiring and compatibility with the store."}
              </p>
              <ArrowUpLeft className="solution-arrow" />
            </button>
            <button
              onClick={() => {
                setCategory("الأقفال الذكية");
                document
                  .getElementById("catalog")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="solution-card"
            >
              <span className="solution-num">03 / ACCESS</span>
              <LockKeyhole size={28} />
              <h3>{lang === "ar" ? "الأقفال الذكية" : "Smart locks"}</h3>
              <p>
                {lang === "ar"
                  ? "تحقق من ملاءمة القفل لبابك وطرق الفتح والاتصال قبل الاختيار."
                  : "Check door fit, access methods, and connectivity before choosing a lock."}
              </p>
              <ArrowUpLeft className="solution-arrow" />
            </button>
          </div>
        </section>
        <section className="section catalog-section" id="catalog">
          <div className="section-heading catalog-heading">
            <div>
              <div className="section-kicker">
                {t.shop} <span> / 02</span>
              </div>
              <h2>
                {lang === "ar" ? "استكشف الكتالوج" : "Browse the catalog"}
              </h2>
              <p>{t.notStock}</p>
              {catalogLoading && (
                <p className="catalog-source-note">{t.catalogLoading}</p>
              )}
              {!catalogLoading && catalogSource === "static" && (
                <p className="catalog-source-note" role="status">
                  {t.catalogLocalNotice}
                </p>
              )}
            </div>
            <div className="catalog-count">
              <b>
                {catalogProducts.filter(hasVerifiedProductEvidence).length}
              </b>
              <span>{t.products}</span>
            </div>
          </div>
          <div className="catalog-tools">
            <label className="search-box">
              <Search size={19} />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder={t.search}
              />
              <kbd>⌘ K</kbd>
            </label>
            <button
              className="filter-button"
              onClick={() =>
                document.querySelector(".filter-row")?.classList.toggle("show")
              }
            >
              <SlidersHorizontal size={17} />
              {lang === "ar" ? "الفلاتر" : "Filters"}
            </button>
            <button
              className={`filter-button ${favorites.length ? "selected" : ""}`}
              onClick={() =>
                setCategory(category === "المفضلة" ? ALL_CATEGORY : "المفضلة")
              }
            >
              <Heart size={16} />
              {t.favorites} {favorites.length ? `· ${favorites.length}` : ""}
            </button>
            <button
              className={`filter-button ${compare.length ? "selected" : ""}`}
              onClick={() =>
                document
                  .querySelector(".compare-panel")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <GitCompareArrows size={16} />
              {t.compare} {compare.length ? `· ${compare.length}` : ""}
            </button>
          </div>
          <div className="filter-row">
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              aria-label={t.category}
            >
              {categoryOptions.map(c => (
                <option key={c} value={c}>
                  {categoryForLanguage(c, lang)}
                </option>
              ))}
              <option value="المفضلة">{t.favorites}</option>
            </select>
            <select
              value={connection}
              onChange={e => setConnection(e.target.value)}
              aria-label={t.connection}
            >
              <option value="">{t.connection}</option>
              {CONNECTION_OPTIONS.map(x => (
                <option key={x} value={x}>
                  {connectionForLanguage(x, lang)}
                </option>
              ))}
            </select>
            <select
              value={useFilter}
              onChange={e => setUseFilter(e.target.value)}
              aria-label={t.usage}
            >
              <option value="">{t.usage}</option>
              {USAGE_OPTIONS.map(x => (
                <option key={x} value={x}>
                  {usageForLanguage(x, lang)}
                </option>
              ))}
            </select>
            <label className="sort-label">
              <ArrowDownUp size={15} />
              {t.sort}
              <select value={sort} onChange={e => setSort(e.target.value)}>
                <option value="relevance">{t.relevance}</option>
                <option value="az">{t.az}</option>
              </select>
            </label>
          </div>
          <p className="catalog-disclaimer">
            <CircleHelp size={14} />
            {t.notePrice}. {t.productLabel}
          </p>
          <div className="product-grid">
            {(category === "المفضلة"
              ? favoriteProducts.filter(
                  p =>
                    !query ||
                    [
                      productForLanguage(p, lang).name,
                      categoryForLanguage(
                        productForLanguage(p, lang).category,
                        lang
                      ),
                    ].some(x =>
                      x.toLocaleLowerCase().includes(query.toLocaleLowerCase())
                    )
                )
              : catalog
            ).map(p => {
              const view = productForLanguage(p, lang);
              return (
                <article className="product-card" key={p.id}>
                  <div className="product-image" onClick={() => setSelected(p)}>
                    <ProductVisual product={p} lang={lang} />
                    <span className="category-tag">
                      {categoryForLanguage(view.category, lang)}
                    </span>
                    <button
                      className={`favorite-btn ${favorites.includes(p.id) ? "is-favorite" : ""}`}
                      aria-label={t.favorites}
                      onClick={e => {
                        e.stopPropagation();
                        toggleFav(p.id);
                      }}
                    >
                      <Heart
                        size={17}
                        fill={
                          favorites.includes(p.id) ? "currentColor" : "none"
                        }
                      />
                    </button>
                  </div>
                  <div className="product-content">
                    <div className="product-brand">
                      <span>{view.company}</span>
                      {p.verifiedModel === true && (
                        <span className="verified-model-label">
                          <ShieldCheck size={12} />
                          {t.verified}
                        </span>
                      )}
                    </div>
                    <h3>{view.name}</h3>
                    <div className="model-line">
                      {t.model}: {view.model}
                    </div>
                    {(view.connection || view.usage) && (
                      <p className="product-meta">
                        {[view.connection, view.usage].filter(Boolean).join(" · ")}
                      </p>
                    )}
                    <div className="price-placeholder">{t.notePrice}</div>
                    <div className="product-actions">
                      <button
                        className="btn btn-primary btn-small"
                        onClick={() => addCart(p.id)}
                      >
                        <Plus size={15} />
                        {t.add}
                      </button>
                      <button
                        className="icon-btn"
                        title={t.details}
                        onClick={() => setSelected(p)}
                      >
                        <ArrowUpLeft size={17} />
                      </button>
                      <button
                        className={`compare-mini ${compare.includes(p.id) ? "selected" : ""}`}
                        title={t.compare}
                        onClick={() => toggleCompare(p.id)}
                      >
                        <GitCompareArrows size={16} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
            {(category === "المفضلة" ? favoriteProducts : catalog).length ===
              0 && (
              <div className="empty-state">
                <PackageSearch size={36} />
                <p>{t.noResults}</p>
              </div>
            )}
          </div>
        </section>
        {compare.length > 0 && (
          <section className="section compare-panel">
            <div className="section-kicker">{t.compare}</div>
            <h2>
              {lang === "ar" ? "مقارنة خياراتك" : "Compare selected options"}
            </h2>
            <div className="compare-grid">
              {compare.map(id => {
                const p =
                  catalogProducts.find(x => x.id === id) ||
                  PRODUCTS.find(x => x.id === id)!;
                const view = productForLanguage(p, lang);
                return (
                  <div className="compare-cell" key={p.id}>
                    <button
                      className="remove-compare"
                      onClick={() => toggleCompare(p.id)}
                      aria-label="Remove"
                    >
                      <X size={14} />
                    </button>
                    <b>{view.name}</b>
                    <small>{t.model}: {view.model}</small>
                    <span>{categoryForLanguage(view.category, lang)}</span>
                    {view.connection && <span>{view.connection}</span>}
                    {view.usage && <span>{view.usage}</span>}
                    {view.verifiedSpecs?.length ? (
                      <small>{view.verifiedSpecs.slice(0, 2).join(" · ")}</small>
                    ) : null}
                    <small>{t.notePrice}</small>
                  </div>
                );
              })}
            </div>
          </section>
        )}
        <section className="service-band" id="services">
          <div className="service-band-art">
            <div className="service-rings" />
            <Wrench size={66} strokeWidth={1} />
            <span>DAEM / CARE</span>
          </div>
          <div className="service-copy">
            <div className="section-kicker">
              {t.services} <span> / 03</span>
            </div>
            <h2>{t.introTitle}</h2>
            <p>{t.servicesText}</p>
            <div className="service-chips">
              <span>
                <Wrench size={15} />
                {t.install}
              </span>
              <span>
                <Settings2 size={15} />
                {t.maintenance}
              </span>
              <span>
                <Cable size={15} />
                {t.upgrade}
              </span>
              <span>
                <LockKeyhole size={15} />
                {t.smartLock}
              </span>
              <span>
                <DoorOpen size={15} />
                {t.intercom}
              </span>
            </div>
            <button
              className="btn btn-primary"
              onClick={() => setAppointmentOpen(true)}
            >
              {t.appointment}
              <ArrowLeft size={16} />
            </button>
          </div>
        </section>
        <section className="section steps-section">
          <div className="section-heading">
            <div>
              <div className="section-kicker">
                {t.why} <span> / 04</span>
              </div>
              <h2>{t.follow}</h2>
            </div>
            <p>{t.human}</p>
          </div>
          <div className="steps-grid">
            <div>
              <span>01</span>
              <MessageCircle />
              <h3>
                {lang === "ar" ? "شارك احتياجك" : "Tell us what you need"}
              </h3>
              <p>
                {lang === "ar"
                  ? "أجب عن أسئلة بسيطة عن المكان والاستخدام."
                  : "Answer a few questions about your space and use."}
              </p>
            </div>
            <div>
              <span>02</span>
              <PackageSearch />
              <h3>{lang === "ar" ? "نستكشف الفئات" : "Explore categories"}</h3>
              <p>
                {lang === "ar"
                  ? "نرشح فئات استرشادية دون افتراض مواصفات."
                  : "We suggest categories without assuming specs."}
              </p>
            </div>
            <div>
              <span>03</span>
              <CalendarDays />
              <h3>
                {lang === "ar" ? "نؤكد مع المتجر" : "Confirm with the store"}
              </h3>
              <p>
                {lang === "ar"
                  ? "يتم تأكيد التفاصيل والأسعار والتوفر مباشرة."
                  : "Details, pricing, and availability are confirmed directly."}
              </p>
            </div>
          </div>
        </section>
        <section className="contact-cta" id="contact">
          <div>
            <div className="section-kicker">DAEM VISION / RIYADH</div>
            <h2>
              {lang === "ar"
                ? "هل ترغب أن نساعدك؟"
                : "Ready to talk it through?"}
            </h2>
            <p>{t.address}</p>
            <div className="contact-actions">
              <a
                className="btn btn-primary"
                href={WA}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} />
                {t.whatsapp}
              </a>
              <a className="btn btn-outline" href="tel:0580429250">
                <Phone size={16} />
                {t.call} · 0580429250
              </a>
              <a
                className="btn btn-outline"
                href={MAPS}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={16} />
                {lang === "ar" ? "افتح الخريطة" : "Open map"}
              </a>
            </div>
          </div>
          <div className="contact-mark">
            <img
              src="/images/daem-vision.jpg"
              alt={lang === "ar" ? "شعار DAEM VISION الأصلي" : "Original DAEM VISION logo"}
            />
          </div>
        </section>
      </main>
      <Footer t={t} />
      <button
        className="floating-ai"
        aria-label={t.askAI}
        onClick={() => setChatOpen(true)}
      >
        <Sparkles size={18} />
        <span>DAEM AI</span>
      </button>
      {chatOpen && (
        <div className="chat-widget" role="dialog" aria-label={t.askAI}>
          <div className="chat-head">
            <div className="ai-avatar">
              <Sparkles size={17} />
            </div>
            <div>
              <b>DAEM AI</b>
              <small>{t.aiIntro}</small>
            </div>
            <button className="icon-btn" onClick={() => setChatOpen(false)}>
              <X />
            </button>
          </div>
          <div className="chat-messages">
            {chat.length === 0 && (
              <div className="chat-welcome">
                <Sparkles size={20} />
                <p>{t.aiWelcome}</p>
                {aiNotice && <small>{aiNotice}</small>}
                <div className="ai-suggestions">
                  {t.aiQuick.map(suggestion => (
                    <button
                      type="button"
                      className="ai-suggestion"
                      key={suggestion}
                      onClick={() => setChatText(suggestion)}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {chat.map((m, i) => (
              <div key={i} className={`chat-bubble ${m.who}`}>
                {m.text}
              </div>
            ))}
            {chatBusy && <div className="chat-bubble ai typing">...</div>}
          </div>
          {aiNotice && <div className="ai-notice">{aiNotice}</div>}
          <div className="chat-compose">
            <input
              value={chatText}
              onChange={e => setChatText(e.target.value)}
              onKeyDown={e => e.key === "Enter" && void askAI()}
              placeholder={t.aiPlaceholder}
              aria-label={t.aiPlaceholder}
              dir={lang === "ar" ? "rtl" : "ltr"}
            />
            <button
              onClick={() => void askAI()}
              disabled={chatBusy}
              aria-label={t.sendQuestion}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
      {consultOpen && (
        <Modal
          title={t.consultation}
          close={() => {
            setConsultOpen(false);
            setConsultSummary(false);
          }}
        >
          <div className="consult-progress">
            {questions.map((_, i) => (
              <span key={i} className={i <= consultStep ? "active" : ""} />
            ))}
          </div>
          {!consultSummary ? (
            <>
              <div className="question-count">
                {t.step} {consultStep + 1} / {questions.length}
              </div>
              <h3 className="question-title">{questions[consultStep].label}</h3>
              <div className="choice-grid">
                {questions[consultStep].options.map(o => (
                  <button
                    key={o}
                    className={`choice ${answers[questions[consultStep].key] === o ? "chosen" : ""}`}
                    onClick={() =>
                      setAnswers(a => ({
                        ...a,
                        [questions[consultStep].key]: o,
                      }))
                    }
                  >
                    {o}
                    {answers[questions[consultStep].key] === o && (
                      <Check size={16} />
                    )}
                  </button>
                ))}
              </div>
              <div className="modal-actions">
                <button
                  className="btn btn-quiet"
                  disabled={consultStep === 0}
                  onClick={() => setConsultStep(s => s - 1)}
                >
                  {t.back}
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() =>
                    consultStep < questions.length - 1
                      ? setConsultStep(s => s + 1)
                      : setConsultSummary(true)
                  }
                >
                  {consultStep < questions.length - 1 ? t.next : t.finish}
                  <ArrowLeft size={16} />
                </button>
              </div>
            </>
          ) : (
            <div className="summary-box">
              <h3>{t.summary}</h3>
              <p>
                {Object.entries(answers)
                  .map(
                    ([k, v]) =>
                      `${questions.find(q => q.key === k)?.label}: ${v}`
                  )
                  .join("\n")}
              </p>
              <p className="muted">
                {lang === "ar"
                  ? "الفئات المقترحة: كاميرات داخلية أو خارجية، IP أو Wi‑Fi، مسجل DVR/NVR، تخزين وشبكات بعد المعاينة."
                  : "Suggested categories: indoor/outdoor, IP or Wi‑Fi cameras, DVR/NVR, storage and networking after site review."}
              </p>
              <p className="notice-text">{t.preliminary}</p>
              <a
                className="btn btn-primary full"
                href={wa(consultationMessage())}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} />
                {t.send}
              </a>
            </div>
          )}
        </Modal>
      )}
      {appointmentOpen && (
        <Modal
          title={t.appointmentTitle}
          close={() => setAppointmentOpen(false)}
        >
          <form
            className="appointment-form"
            onSubmit={e => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const m = `طلب موعد مبدئي — DAEM VISION\nالخدمة: ${f.get("service")}\nالتاريخ: ${f.get("date")}\nالوقت: ${f.get("time")}\nنوع الموقع: ${f.get("site")}\nالهاتف: ${f.get("phone")}\nالوصف: ${f.get("description")}\n\n${t.notAppointment}`;
              window.open(wa(m), "_blank", "noopener,noreferrer");
            }}
          >
            <label>
              {t.serviceType}
              <select name="service" required>
                <option value="">{t.select}</option>
                {[
                  t.install,
                  t.maintenance,
                  t.upgrade,
                  t.smartLock,
                  t.intercom,
                  t.other,
                ].map(x => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <div className="form-row">
              <label>
                {t.date}
                <input
                  name="date"
                  type="date"
                  required
                  min={new Date().toISOString().slice(0, 10)}
                />
              </label>
              <label>
                {t.time}
                <select name="time" required>
                  <option value="">{t.select}</option>
                  {["09:00", "11:00", "13:00", "15:00", "17:00", "19:00"].map(
                    x => (
                      <option key={x}>{x}</option>
                    )
                  )}
                </select>
              </label>
            </div>
            <label>
              {t.siteType}
              <select name="site" required>
                <option value="">{t.select}</option>
                {[t.home, t.shopSite, t.office, t.warehouse].map(x => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label>
              {t.description}
              <textarea name="description" rows={3} required />
            </label>
            <label>
              {t.mobile}
              <input
                name="phone"
                type="tel"
                required
                placeholder="05xxxxxxxx"
                pattern="[0-9+ ]{9,15}"
              />
            </label>
            <p className="notice-text">{t.notAppointment}</p>
            <button className="btn btn-primary full" type="submit">
              <MessageCircle size={17} />
              {t.send}
            </button>
          </form>
        </Modal>
      )}
      {selected && (
        <Modal key={selected.id} title={t.details} close={() => setSelected(null)}>
          <div className="detail-content">
            <ProductVisual
              product={selected}
              className="detail-photo"
              lang={lang}
            />
            <span className="category-tag">
              {categoryForLanguage(
                productForLanguage(selected, lang).category,
                lang
              )}
            </span>
            <h2>{productForLanguage(selected, lang).name}</h2>
            <p>{productForLanguage(selected, lang).description}</p>
            <dl>
              <div>
                <dt>{t.company}</dt>
                <dd>{productForLanguage(selected, lang).company}</dd>
              </div>
              <div>
                <dt>{t.category}</dt>
                <dd>
                  {categoryForLanguage(
                    productForLanguage(selected, lang).category,
                    lang
                  )}
                </dd>
              </div>
              {productForLanguage(selected, lang).connection && (
                <div>
                  <dt>{t.connection}</dt>
                  <dd>{productForLanguage(selected, lang).connection}</dd>
                </div>
              )}
              {productForLanguage(selected, lang).usage && (
                <div>
                  <dt>{t.usage}</dt>
                  <dd>{productForLanguage(selected, lang).usage}</dd>
                </div>
              )}
              <div>
                <dt>{t.model}</dt>
                <dd>{productForLanguage(selected, lang).model}</dd>
              </div>
            </dl>
            {selected.verifiedSpecs?.length ? (
              <div className="verified-specs">
                <h3>{t.specs}</h3>
                <ul>
                  {selected.verifiedSpecs.map(spec => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div className="product-source-card">
              <p>{t.notePrice}</p>
              {selected.manufacturerPage ? (
                <a
                  href={selected.manufacturerPage}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.source}
                  <ArrowUpLeft size={14} />
                </a>
              ) : null}
              {selected.imageSourcePage ? (
                <a
                  href={selected.imageSourcePage}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.imageRights}:{" "}
                  {selected.copyrightStatus ||
                    (lang === "ar"
                      ? "الإذن التجاري غير معلوم"
                      : "Commercial permission not stated")}
                  <ArrowUpLeft size={14} />
                </a>
              ) : null}
            </div>
            <div className="modal-actions">
              <button
                className="btn btn-outline"
                onClick={() => toggleCompare(selected.id)}
              >
                <GitCompareArrows />
                {t.compare}
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  addCart(selected.id);
                  setSelected(null);
                }}
              >
                <Plus />
                {t.add}
              </button>
            </div>
          </div>
        </Modal>
      )}
      {cartOpen && (
        <Modal title={t.cart} close={() => setCartOpen(false)}>
          <div className="cart-list">
            {cart.length ? (
              cart.map(item => {
                const p =
                  catalogProducts.find(y => y.id === item.id) ||
                  PRODUCTS.find(y => y.id === item.id)!;
                const view = productForLanguage(p, lang);
                return (
                  <div className="cart-item" key={p.id}>
                    <ProductVisual
                      product={p}
                      className="cart-art"
                      lang={lang}
                    />
                    <div className="cart-product">
                      <b>{view.name}</b>
                      <small>
                        {categoryForLanguage(view.category, lang)} ·{" "}
                        {t.notePrice}
                      </small>
                      <div className="quantity-control">
                        <button
                          onClick={() =>
                            setCart(s =>
                              s.map(x =>
                                x.id === p.id
                                  ? { ...x, qty: Math.max(1, x.qty - 1) }
                                  : x
                              )
                            )
                          }
                        >
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button
                          onClick={() =>
                            setCart(s =>
                              s.map(x =>
                                x.id === p.id ? { ...x, qty: x.qty + 1 } : x
                              )
                            )
                          }
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button
                      className="icon-btn danger"
                      onClick={() => setCart(s => s.filter(x => x.id !== p.id))}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                );
              })
            ) : (
              <div className="empty-state">
                <ShoppingBag size={32} />
                <p>{t.empty}</p>
              </div>
            )}
          </div>
          <label className="note-field">
            {t.note}
            <textarea
              rows={3}
              value={cartNote}
              onChange={e => setCartNote(e.target.value)}
            />
          </label>
          <p className="notice-text">{t.preliminary}</p>
          <a
            className={`btn btn-primary full ${cart.length === 0 ? "disabled" : ""}`}
            href={cart.length ? wa(orderText()) : undefined}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} />
            {t.send}
          </a>
        </Modal>
      )}
    </div>
  );
}
function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={e => e.target === e.currentTarget && close()}
    >
      <section className="modal" role="dialog" aria-modal="true">
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="icon-btn" onClick={close} aria-label="Close">
            <X />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </section>
    </div>
  );
}
function Footer({ t }: { t: typeof AR }) {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <img src="/images/daem-vision.jpg" alt={t.brand} />
        <span>
          <b>DAEM VISION</b>
          <small>{t.brand}</small>
        </span>
      </div>
      <div className="footer-links">
        <a href="#catalog">{t.shop}</a>
        <a href="#services">{t.services}</a>
        <a href={MAPS} target="_blank" rel="noreferrer">
          {t.address}
        </a>
        <a href="tel:0580429250">0580429250</a>
        <a
          href="/admin"
          onClick={e => {
            e.preventDefault();
            history.pushState({}, "", "/admin");
            window.dispatchEvent(new PopStateEvent("popstate"));
          }}
        >
          {t.admin}
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} DAEM VISION</span>
        <span>{t.notePrice}</span>
      </div>
    </footer>
  );
}
export default App;
