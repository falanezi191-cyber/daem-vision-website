import { VERIFIED_PRODUCTS } from "./verified-products";

export type ProductFields = {
  name: string;
  company: string;
  model: string;
  category: string;
  connection: string;
  usage: string;
  description: string;
};

export type ProductTranslation = Partial<ProductFields> & {
  verifiedSpecs?: string[];
  copyrightStatus?: string;
};

export type Product = ProductFields & {
  id: string;
  icon: string;
  image?: string;
  manufacturerPage?: string;
  sourceUrls?: string[];
  imageSourcePage?: string;
  copyrightStatus?: string;
  verifiedSpecs?: string[];
  verifiedModel?: boolean;
  translations?: { en?: ProductTranslation };
};

export function hasVerifiedProductEvidence(product: Product): boolean {
  return (
    product.verifiedModel === true &&
    Boolean(
      product.image &&
        product.manufacturerPage &&
        product.imageSourcePage &&
        product.sourceUrls?.length &&
        product.copyrightStatus
    )
  );
}

export type CatalogSource = "supabase" | "static";
export type CatalogResponse = {
  products: Product[];
  source: CatalogSource;
  advisory: boolean;
};

export const ALL_CATEGORY = "الكل";
export const CATEGORIES = [
  ALL_CATEGORY,
  "كاميرات المراقبة",
  "الأجراس والإنتركم",
  "الأقفال الذكية",
];
export const CATEGORY_TRANSLATIONS: Record<string, string> = {
  [ALL_CATEGORY]: "All categories",
  "كاميرات المراقبة": "Security cameras",
  "الأجراس والإنتركم": "Doorbells & intercoms",
  "الأقفال الذكية": "Smart locks",
  "كاميرات داخلية": "Indoor cameras",
  "كاميرات خارجية": "Outdoor cameras",
  PTZ: "PTZ cameras",
  "Wi‑Fi": "Wi-Fi cameras",
  IP: "IP cameras",
  "DVR / NVR": "DVR / NVR recorders",
  "التخزين والشبكات": "Storage & networking",
  "التحكم بالدخول": "Access control",
  الملحقات: "Accessories",
};

const ADVISORY_PRODUCTS: Product[] = [
  {
    id: "p01",
    name: "كاميرا مراقبة داخلية",
    company: "خيارات استرشادية",
    model: "يُحدد بعد معرفة الاحتياج",
    category: "كاميرات داخلية",
    connection: "Wi‑Fi أو IP",
    usage: "منزل · مكتب",
    description:
      "فئة كاميرات للمراقبة الداخلية. زاوية الرؤية وطريقة الاتصال والخصائص تُحدد مع المتجر حسب المكان.",
    icon: "camera",
    translations: {
      en: {
        name: "Indoor security camera",
        company: "Advisory options",
        model: "To be selected after assessing needs",
        category: "Indoor cameras",
        connection: "Wi-Fi or IP",
        usage: "Home · office",
        description:
          "An indoor monitoring camera category. Viewing angle, connection method, and features should be confirmed with the store for the site.",
      },
    },
  },
  {
    id: "p02",
    name: "كاميرا خارجية مقاومة للعوامل الجوية",
    company: "خيارات استرشادية",
    model: "يُحدد بعد معرفة الاحتياج",
    category: "كاميرات خارجية",
    connection: "IP / سلكي",
    usage: "مدخل · واجهة · موقف",
    description:
      "خيار استرشادي لمراقبة المساحات الخارجية؛ يلزم تأكيد تصنيف الحماية والمواصفات الفعلية من المتجر.",
    icon: "outdoor",
    translations: {
      en: {
        name: "Weather-resistant outdoor camera category",
        company: "Advisory options",
        model: "To be selected after assessing needs",
        category: "Outdoor cameras",
        connection: "IP / wired",
        usage: "Entrance · facade · parking area",
        description:
          "An advisory option for outdoor monitoring. Confirm the protection rating and actual specifications with the store.",
      },
    },
  },
  {
    id: "p03",
    name: "كاميرا متحركة PTZ",
    company: "خيارات استرشادية",
    model: "يُحدد بعد معرفة الاحتياج",
    category: "PTZ",
    connection: "IP",
    usage: "ساحة · منشأة",
    description:
      "كاميرا متحركة ضمن فئة PTZ. مدى الحركة والتقريب والملاءمة تحتاج تقييماً وتأكيداً من المتجر.",
    icon: "ptz",
    translations: {
      en: {
        name: "PTZ camera category",
        company: "Advisory options",
        model: "To be selected after assessing needs",
        category: "PTZ cameras",
        connection: "IP",
        usage: "Yard · facility",
        description:
          "A pan-tilt-zoom camera category. Movement range, zoom, and suitability require site assessment and store confirmation.",
      },
    },
  },
  {
    id: "p04",
    name: "كاميرا Wi‑Fi منزلية",
    company: "خيارات استرشادية",
    model: "يُحدد بعد معرفة الاحتياج",
    category: "Wi‑Fi",
    connection: "Wi‑Fi",
    usage: "منزل · غرفة",
    description:
      "فئة اتصال لاسلكي للاستخدامات المناسبة؛ تعتمد التجربة على تغطية الشبكة ومتطلبات المتجر.",
    icon: "wifi",
    translations: {
      en: {
        name: "Home Wi-Fi camera category",
        company: "Advisory options",
        model: "To be selected after assessing needs",
        category: "Wi-Fi cameras",
        connection: "Wi-Fi",
        usage: "Home · room",
        description:
          "A wireless-connectivity category for suitable uses. Performance depends on network coverage and store-verified requirements.",
      },
    },
  },
  {
    id: "p05",
    name: "كاميرا IP شبكية",
    company: "خيارات استرشادية",
    model: "يُحدد بعد معرفة الاحتياج",
    category: "IP",
    connection: "IP / Ethernet",
    usage: "مكتب · محل · منشأة",
    description:
      "كاميرا شبكية استرشادية لأنظمة IP؛ اختيار الدقة والتوافق يتم بعد تحديد بقية مكونات النظام.",
    icon: "ip",
    translations: {
      en: {
        name: "IP network camera category",
        company: "Advisory options",
        model: "To be selected after assessing needs",
        category: "IP cameras",
        connection: "IP / Ethernet",
        usage: "Office · shop · facility",
        description:
          "An advisory network-camera category for IP systems. Resolution and compatibility should be selected after the other system components are known.",
      },
    },
  },
  {
    id: "p06",
    name: "كاميرا داخلية ثابتة",
    company: "خيارات استرشادية",
    model: "يُحدد بعد معرفة الاحتياج",
    category: "كاميرات داخلية",
    connection: "IP / Wi‑Fi",
    usage: "منزل · مكتب",
    description:
      "فئة داخلية ثابتة؛ مجال الرؤية وطريقة التسجيل يحددهما احتياج الموقع.",
    icon: "camera",
    translations: {
      en: {
        name: "Fixed indoor camera category",
        company: "Advisory options",
        model: "To be selected after assessing needs",
        category: "Indoor cameras",
        connection: "IP / Wi-Fi",
        usage: "Home · office",
        description:
          "A fixed indoor camera category. The field of view and recording method depend on site needs.",
      },
    },
  },
  {
    id: "p07",
    name: "كاميرا خارجية قُبّبية",
    company: "خيارات استرشادية",
    model: "يُحدد بعد معرفة الاحتياج",
    category: "كاميرات خارجية",
    connection: "IP / سلكي",
    usage: "واجهة · مدخل",
    description:
      "تصميم فئة مناسب لبعض نقاط المراقبة الخارجية؛ المنتج الفعلي وخصائصه بحاجة لتأكيد المتجر.",
    icon: "outdoor",
    translations: {
      en: {
        name: "Outdoor dome camera category",
        company: "Advisory options",
        model: "To be selected after assessing needs",
        category: "Outdoor cameras",
        connection: "IP / wired",
        usage: "Facade · entrance",
        description:
          "A form-factor category that may suit some outdoor monitoring points. Confirm the actual product and its features with the store.",
      },
    },
  },
  {
    id: "p08",
    name: "كاميرا خارجية أسطوانية",
    company: "خيارات استرشادية",
    model: "يُحدد بعد معرفة الاحتياج",
    category: "كاميرات خارجية",
    connection: "IP / سلكي",
    usage: "محيط · موقف",
    description:
      "فئة كاميرات خارجية استرشادية؛ لا تمثل موديل أو مخزوناً محدداً.",
    icon: "outdoor",
    translations: {
      en: {
        name: "Outdoor bullet camera category",
        company: "Advisory options",
        model: "To be selected after assessing needs",
        category: "Outdoor cameras",
        connection: "IP / wired",
        usage: "Perimeter · parking area",
        description:
          "An advisory outdoor-camera category; it does not represent a specific model or confirmed stock.",
      },
    },
  },
  {
    id: "p09",
    name: "كاميرا PTZ للمساحات الواسعة",
    company: "خيارات استرشادية",
    model: "يُحدد بعد معرفة الاحتياج",
    category: "PTZ",
    connection: "IP",
    usage: "مستودع · ساحة",
    description:
      "فئة PTZ للمساحات الواسعة؛ التغطية والخصائص الفنية تتطلب دراسة الموقع.",
    icon: "ptz",
    translations: {
      en: {
        name: "PTZ camera category for wider areas",
        company: "Advisory options",
        model: "To be selected after assessing needs",
        category: "PTZ cameras",
        connection: "IP",
        usage: "Warehouse · yard",
        description:
          "A PTZ category for wider areas. Coverage and technical features require a site assessment.",
      },
    },
  },
  {
    id: "p10",
    name: "كاميرا Wi‑Fi للمنزل",
    company: "خيارات استرشادية",
    model: "يُحدد بعد معرفة الاحتياج",
    category: "Wi‑Fi",
    connection: "Wi‑Fi",
    usage: "منزل",
    description:
      "اقتراح فئة للاستخدام المنزلي المتصل بالشبكة اللاسلكية؛ يلزم تأكيد التوافق من المتجر.",
    icon: "wifi",
    translations: {
      en: {
        name: "Home Wi-Fi camera option",
        company: "Advisory options",
        model: "To be selected after assessing needs",
        category: "Wi-Fi cameras",
        connection: "Wi-Fi",
        usage: "Home",
        description:
          "An advisory category for home use over a wireless network. Confirm compatibility with the store.",
      },
    },
  },
  {
    id: "p11",
    name: "كاميرا IP للمنشآت",
    company: "خيارات استرشادية",
    model: "يُحدد بعد معرفة الاحتياج",
    category: "IP",
    connection: "IP / PoE محتمل",
    usage: "منشأة · مكتب",
    description:
      "فئة شبكية للمنشآت؛ معيار الطاقة والتسجيل والتوافق غير محدد حتى مراجعة الموقع.",
    icon: "ip",
    translations: {
      en: {
        name: "IP camera category for facilities",
        company: "Advisory options",
        model: "To be selected after assessing needs",
        category: "IP cameras",
        connection: "IP / PoE may apply",
        usage: "Facility · office",
        description:
          "A network-camera category for facilities. Power standard, recording, and compatibility are not determined until the site is reviewed.",
      },
    },
  },
  {
    id: "p12",
    name: "كاميرا مراقبة صوتية",
    company: "خيارات استرشادية",
    model: "يُحدد بعد معرفة الاحتياج",
    category: "كاميرات داخلية",
    connection: "حسب الموديل",
    usage: "منزل · محل",
    description:
      "فئة قد تتضمن التقاط الصوت بحسب الموديل والأنظمة ذات الصلة؛ تحقق من المتجر قبل الاختيار.",
    icon: "camera",
    translations: {
      en: {
        name: "Camera category with possible audio capture",
        company: "Advisory options",
        model: "To be selected after assessing needs",
        category: "Indoor cameras",
        connection: "Depends on model",
        usage: "Home · shop",
        description:
          "This category may include audio capture depending on the model and applicable systems; verify with the store before choosing.",
      },
    },
  },
  {
    id: "p13",
    name: "مسجل فيديو DVR",
    company: "خيارات استرشادية",
    model: "يُحدد حسب عدد القنوات",
    category: "DVR / NVR",
    connection: "سلكي",
    usage: "نظام كاميرات",
    description:
      "فئة مسجلات DVR؛ عدد القنوات والتوافق والسعة تُحدد بعد حصر الكاميرات.",
    icon: "recorder",
    translations: {
      en: {
        name: "DVR video recorder category",
        company: "Advisory options",
        model: "To be selected based on channel count",
        category: "DVR / NVR recorders",
        connection: "Wired",
        usage: "Camera system",
        description:
          "A DVR recorder category. Channel count, compatibility, and capacity should be determined after the cameras are identified.",
      },
    },
  },
  {
    id: "p14",
    name: "مسجل شبكي NVR",
    company: "خيارات استرشادية",
    model: "يُحدد حسب عدد القنوات",
    category: "DVR / NVR",
    connection: "IP / شبكة",
    usage: "نظام كاميرات IP",
    description:
      "فئة مسجلات NVR للأنظمة الشبكية؛ الخصائص وعدد القنوات تتطلب تأكيداً من المتجر.",
    icon: "recorder",
    translations: {
      en: {
        name: "NVR network recorder category",
        company: "Advisory options",
        model: "To be selected based on channel count",
        category: "DVR / NVR recorders",
        connection: "IP / network",
        usage: "IP camera system",
        description:
          "An NVR recorder category for network systems. Features and channel count require store confirmation.",
      },
    },
  },
  {
    id: "p15",
    name: "قرص تخزين للمراقبة",
    company: "خيارات استرشادية",
    model: "السعة تُحدد حسب الحاجة",
    category: "التخزين والشبكات",
    connection: "داخلي للمسجل",
    usage: "تسجيل الفيديو",
    description:
      "خيار تخزين استرشادي؛ السعة وملاءمة الاستخدام والمنتج الفعلي تحتاج تأكيد المتجر.",
    icon: "storage",
    translations: {
      en: {
        name: "Storage drive category for surveillance",
        company: "Advisory options",
        model: "Capacity to be selected based on needs",
        category: "Storage & networking",
        connection: "Installed inside recorder",
        usage: "Video recording",
        description:
          "An advisory storage option. Capacity, suitability, and the actual product require store confirmation.",
      },
    },
  },
  {
    id: "p16",
    name: "مبدّل شبكة للكاميرات",
    company: "خيارات استرشادية",
    model: "يُحدد حسب التصميم",
    category: "التخزين والشبكات",
    connection: "Ethernet / PoE محتمل",
    usage: "شبكة كاميرات IP",
    description:
      "فئة تجهيز شبكات؛ عدد المنافذ وخصائص الطاقة والتوافق تحددها معاينة النظام.",
    icon: "network",
    translations: {
      en: {
        name: "Network switch category for cameras",
        company: "Advisory options",
        model: "To be selected based on system design",
        category: "Storage & networking",
        connection: "Ethernet / PoE may apply",
        usage: "IP camera network",
        description:
          "A networking equipment category. Port count, power features, and compatibility should be determined during system review.",
      },
    },
  },
  {
    id: "p17",
    name: "موجّه / نقطة وصول",
    company: "خيارات استرشادية",
    model: "يُحدد حسب التغطية",
    category: "التخزين والشبكات",
    connection: "Wi‑Fi / Ethernet",
    usage: "منزل · مكتب",
    description:
      "مكونات شبكة استرشادية لتحسين الاتصال؛ لا تُفترض التغطية قبل تقييم الموقع.",
    icon: "network",
    translations: {
      en: {
        name: "Router / access point category",
        company: "Advisory options",
        model: "To be selected based on coverage needs",
        category: "Storage & networking",
        connection: "Wi-Fi / Ethernet",
        usage: "Home · office",
        description:
          "Advisory network components to support connectivity. Coverage should not be assumed before assessing the site.",
      },
    },
  },
  {
    id: "p18",
    name: "قفل ذكي للباب",
    company: "خيارات استرشادية",
    model: "يُحدد حسب الباب",
    category: "الأقفال الذكية",
    connection: "حسب الموديل",
    usage: "منزل · مكتب",
    description:
      "فئة أقفال ذكية؛ طريقة الفتح والتوافق مع الباب والاتصال تحتاج تحققاً من المتجر.",
    icon: "lock",
    translations: {
      en: {
        name: "Smart door lock category",
        company: "Advisory options",
        model: "To be selected based on the door",
        category: "Smart locks",
        connection: "Depends on model",
        usage: "Home · office",
        description:
          "A smart-lock category. Unlocking method, door compatibility, and connectivity require store verification.",
      },
    },
  },
  {
    id: "p19",
    name: "جرس باب ذكي",
    company: "خيارات استرشادية",
    model: "يُحدد حسب الاتصال",
    category: "الأجراس والإنتركم",
    connection: "Wi‑Fi أو سلكي",
    usage: "منزل · شقة",
    description:
      "فئة جرس ذكي؛ خصائص التنبيه والاتصال والتوافق تحتاج تأكيداً من المتجر.",
    icon: "bell",
    translations: {
      en: {
        name: "Smart doorbell category",
        company: "Advisory options",
        model: "To be selected based on connectivity",
        category: "Doorbells & intercoms",
        connection: "Wi-Fi or wired",
        usage: "Home · apartment",
        description:
          "A smart doorbell category. Notification features, connectivity, and compatibility require store confirmation.",
      },
    },
  },
  {
    id: "p20",
    name: "إنتركم صوتي",
    company: "خيارات استرشادية",
    model: "يُحدد حسب المبنى",
    category: "الأجراس والإنتركم",
    connection: "سلكي / حسب النظام",
    usage: "منزل · مبنى",
    description:
      "فئة إنتركم صوتي؛ عدد الوحدات ومتطلبات التمديد تُحدد بعد معاينة الموقع.",
    icon: "intercom",
    translations: {
      en: {
        name: "Audio intercom category",
        company: "Advisory options",
        model: "To be selected based on the building",
        category: "Doorbells & intercoms",
        connection: "Wired / system-dependent",
        usage: "Home · building",
        description:
          "An audio intercom category. Unit count and wiring requirements should be determined after a site visit.",
      },
    },
  },
  {
    id: "p21",
    name: "إنتركم مرئي",
    company: "خيارات استرشادية",
    model: "يُحدد حسب المبنى",
    category: "الأجراس والإنتركم",
    connection: "سلكي / شبكة",
    usage: "منزل · مكتب",
    description:
      "فئة إنتركم مرئي؛ مواصفات الشاشة والتوافق والتركيب بحاجة لتأكيد المتجر.",
    icon: "intercom",
    translations: {
      en: {
        name: "Video intercom category",
        company: "Advisory options",
        model: "To be selected based on the building",
        category: "Doorbells & intercoms",
        connection: "Wired / network",
        usage: "Home · office",
        description:
          "A video intercom category. Screen specifications, compatibility, and installation require store confirmation.",
      },
    },
  },
  {
    id: "p22",
    name: "قارئ تحكم بالدخول",
    company: "خيارات استرشادية",
    model: "يُحدد حسب الأبواب",
    category: "التحكم بالدخول",
    connection: "حسب النظام",
    usage: "مكتب · منشأة",
    description:
      "فئة للتحكم بالدخول؛ طريقة التعريف وإدارة الصلاحيات والتوافق تتحدد مع المتجر.",
    icon: "access",
    translations: {
      en: {
        name: "Access-control reader category",
        company: "Advisory options",
        model: "To be selected based on the doors",
        category: "Access control",
        connection: "Depends on system",
        usage: "Office · facility",
        description:
          "An access-control category. Identification method, permissions management, and compatibility should be determined with the store.",
      },
    },
  },
  {
    id: "p23",
    name: "وحدة تحكم وصول للأبواب",
    company: "خيارات استرشادية",
    model: "يُحدد حسب النظام",
    category: "التحكم بالدخول",
    connection: "سلكي / شبكة",
    usage: "مكتب · منشأة",
    description:
      "مكون استرشادي لنظام دخول؛ تصميم النظام ومتطلبات السلامة تتطلب مختصاً.",
    icon: "access",
    translations: {
      en: {
        name: "Door access-control unit category",
        company: "Advisory options",
        model: "To be selected based on the system",
        category: "Access control",
        connection: "Wired / network",
        usage: "Office · facility",
        description:
          "An advisory component for an entry system. System design and safety requirements need a qualified specialist.",
      },
    },
  },
  {
    id: "p24",
    name: "ملحقات وتركيب أنظمة المراقبة",
    company: "خيارات استرشادية",
    model: "حسب معاينة الموقع",
    category: "الملحقات",
    connection: "متنوع",
    usage: "جميع المواقع",
    description:
      "ملحقات وتمديدات وأعمال تركيب محتملة، تُحدد بعد المعاينة ومراجعة توافق النظام.",
    icon: "tools",
    translations: {
      en: {
        name: "Surveillance accessories and installation category",
        company: "Advisory options",
        model: "Based on site assessment",
        category: "Accessories",
        connection: "Varies",
        usage: "All site types",
        description:
          "Potential accessories, cabling, and installation work, determined after a site visit and system compatibility review.",
      },
    },
  },
];

export const PRODUCTS: Product[] = [...ADVISORY_PRODUCTS, ...VERIFIED_PRODUCTS];

export const DISCLAIMER =
  "السعر والموديل والمواصفات والتوفر تحتاج تأكيد المتجر";
export const CONNECTION_OPTIONS = [
  "Wi‑Fi",
  "IP",
  "سلكي",
  "شبكة",
  "Ethernet",
  "PoE",
  "Bluetooth",
  "Zigbee",
  "Matter",
  "Thread",
  "Z-Wave",
  "4G LTE",
];
export const USAGE_OPTIONS = ["منزل", "مكتب", "محل", "منشأة", "مدخل", "موقف"];
const EN_CONNECTIONS: Record<string, string> = {
  "Wi‑Fi": "Wi-Fi",
  IP: "IP",
  سلكي: "Wired",
  شبكة: "Network",
  Ethernet: "Ethernet",
  PoE: "PoE",
  Bluetooth: "Bluetooth",
  Zigbee: "Zigbee",
  Matter: "Matter",
  Thread: "Thread",
  "Z-Wave": "Z-Wave",
  "4G LTE": "4G LTE",
};
const EN_USAGE: Record<string, string> = {
  منزل: "Home",
  مكتب: "Office",
  محل: "Shop",
  منشأة: "Facility",
  مدخل: "Entrance",
  موقف: "Parking",
};

export function productForLanguage(
  product: Product,
  lang: "ar" | "en"
): Product {
  if (lang === "ar" || !product.translations?.en) return product;
  return {
    ...product,
    ...product.translations.en,
    id: product.id,
    icon: product.icon,
    translations: product.translations,
  };
}

export function categoryForLanguage(
  category: string,
  lang: "ar" | "en"
): string {
  return lang === "en" ? CATEGORY_TRANSLATIONS[category] || category : category;
}

export function connectionForLanguage(
  connection: string,
  lang: "ar" | "en"
): string {
  return lang === "en" ? EN_CONNECTIONS[connection] || connection : connection;
}

export function usageForLanguage(usage: string, lang: "ar" | "en"): string {
  return lang === "en" ? EN_USAGE[usage] || usage : usage;
}

const ICONS = new Set([
  "camera",
  "outdoor",
  "ptz",
  "wifi",
  "ip",
  "recorder",
  "storage",
  "network",
  "lock",
  "bell",
  "intercom",
  "access",
  "tools",
]);
function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function text(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function parseCatalogResponse(value: unknown): CatalogResponse | null {
  if (
    !isRecord(value) ||
    !Array.isArray(value.products) ||
    (value.source !== "supabase" && value.source !== "static") ||
    typeof value.advisory !== "boolean"
  )
    return null;
  const products: Product[] = [];
  for (const item of value.products) {
    if (
      !isRecord(item) ||
      !text(item.id) ||
      !text(item.name) ||
      !text(item.category)
    )
      return null;
    const fields: ProductFields = {
      name: item.name,
      company:
        typeof item.company === "string" ? item.company : "خيارات استرشادية",
      model:
        typeof item.model === "string"
          ? item.model
          : "يُحدد بعد معرفة الاحتياج",
      category: item.category,
      connection: typeof item.connection === "string" ? item.connection : "",
      usage: typeof item.usage === "string" ? item.usage : "",
      description: typeof item.description === "string" ? item.description : "",
    };
    const rawTranslations =
      isRecord(item.translations) && isRecord(item.translations.en)
        ? item.translations.en
        : undefined;
    const translations = rawTranslations
      ? {
          en: {
            ...Object.fromEntries(
              Object.entries(rawTranslations).filter(
                ([key, copy]) =>
                  [
                    "name",
                    "company",
                    "model",
                    "category",
                    "connection",
                    "usage",
                    "description",
                  ].includes(key) && typeof copy === "string"
              )
            ),
            ...(Array.isArray(rawTranslations.verifiedSpecs)
              ? {
                  verifiedSpecs: rawTranslations.verifiedSpecs.filter(
                    (spec): spec is string =>
                      typeof spec === "string" && spec.trim().length > 0
                  ),
                }
              : {}),
            ...(typeof rawTranslations.copyrightStatus === "string"
              ? { copyrightStatus: rawTranslations.copyrightStatus }
              : {}),
          } as ProductTranslation,
        }
      : undefined;
    const sourceUrls = Array.isArray(item.sourceUrls)
      ? item.sourceUrls.filter(
          (url): url is string =>
            typeof url === "string" && /^https:\/\//.test(url)
        )
      : undefined;
    const verifiedSpecs = Array.isArray(item.verifiedSpecs)
      ? item.verifiedSpecs.filter(
          (spec): spec is string =>
            typeof spec === "string" && spec.trim().length > 0
        )
      : undefined;
    products.push({
      ...fields,
      id: item.id,
      icon:
        typeof item.icon === "string" && ICONS.has(item.icon)
          ? item.icon
          : "camera",
      ...(typeof item.image === "string" &&
      item.image.startsWith("/images/products/")
        ? { image: item.image }
        : {}),
      ...(typeof item.manufacturerPage === "string" &&
      /^https:\/\//.test(item.manufacturerPage)
        ? { manufacturerPage: item.manufacturerPage }
        : {}),
      ...(sourceUrls ? { sourceUrls } : {}),
      ...(typeof item.imageSourcePage === "string" &&
      /^https:\/\//.test(item.imageSourcePage)
        ? { imageSourcePage: item.imageSourcePage }
        : {}),
      ...(typeof item.copyrightStatus === "string"
        ? { copyrightStatus: item.copyrightStatus }
        : {}),
      ...(verifiedSpecs ? { verifiedSpecs } : {}),
      ...(typeof item.verifiedModel === "boolean"
        ? { verifiedModel: item.verifiedModel }
        : {}),
      ...(translations ? { translations } : {}),
    });
  }
  if (
    !products.length ||
    new Set(products.map(product => product.id)).size !== products.length
  )
    return null;
  return { products, source: value.source, advisory: value.advisory };
}
