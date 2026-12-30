import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { ServiceWorkerRegister } from "@/components/pwa/service-worker-register";
import { VERSION } from "@/lib/version";
import { stats } from "@/lib/fund-data";

const SITE_URL = "https://assets.alxbykov.ru";
const SITE_TITLE = "DAF International — Фонд дистрессовых активов";
const SITE_DESCRIPTION =
  `Международный инвестиционный фонд: ${stats.platforms} аукционов, ${stats.countries} стран, 13 юр.лиц, оффшорная структура с SPV, дорожная карта 2025–2028+.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | DAF International",
  },
  description: SITE_DESCRIPTION,
  applicationName: "DAF International",
  generator: "Next.js 16",
  keywords: [
    "дистрессовые активы",
    "инвестиционный фонд",
    "аукционы",
    "недвижимость с торгов",
    "флиппинг",
    "оффшорный фонд",
    "SPV",
    "Copart",
    "BOE Subastas",
    "Т-Банкрот",
    "assets.alxbykov.ru",
  ],
  authors: [{ name: "DAF International", url: SITE_URL }],
  creator: "DAF International",
  publisher: "DAF International",

  // Canonical & alternates
  alternates: {
    canonical: SITE_URL,
    languages: { "ru-RU": SITE_URL },
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  // PWA
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "DAF International",
    statusBarStyle: "black-translucent",
  },
  formatDetection: { telephone: false },

  // Иконки
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },

  // Open Graph
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: "DAF International — Фонд дистрессовых активов",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "DAF International — Фонд дистрессовых активов",
        type: "image/png",
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    site: "@alxbykov",
    creator: "@alxbykov",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },

  // Верификация (заменить коды на реальные)
  verification: {
    google: "google-site-verification-code",
    yandex: "yandex-verification-code",
  },

  other: {
    "theme-color": "#c9a45c",
    "msapplication-TileColor": "#1a1d2e",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#1a1d2e" },
    { media: "(prefers-color-scheme: light)", color: "#c9a45c" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

const themeInitScript = `
(function() {
  try {
    var raw = localStorage.getItem('daf-theme');
    var mode = 'dark';
    var style = 'gold';
    if (raw) {
      var p = JSON.parse(raw);
      if (p.mode === 'light' || p.mode === 'dark') mode = p.mode;
      if (['gold','royal','sunset','matrix'].indexOf(p.style) >= 0) style = p.style;
    }
    var root = document.documentElement;
    root.setAttribute('data-mode', mode);
    root.setAttribute('data-style', style);
    if (mode === 'dark') root.classList.add('dark');
    root.style.colorScheme = mode;
  } catch (e) {}
})();
`;

/** JSON-LD schema.org — основной блок (WebSite, Organization, WebPage, FinancialProduct) */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "DAF International — Фонд дистрессовых активов",
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "ru-RU",
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "DAF International",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon-512.png`,
        width: 512,
        height: 512,
      },
      description: SITE_DESCRIPTION,
      areaServed: "Global",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: SITE_TITLE,
      description: SITE_DESCRIPTION,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      datePublished: "2025-07-01",
      dateModified: VERSION.updatedAt.split(" ")[0],
      inLanguage: "ru-RU",
      primaryImageOfPage: { "@type": "ImageObject", url: `${SITE_URL}/og-image.png` },
    },
    {
      "@type": "FinancialProduct",
      name: "Инвестиционный фонд дистрессовых активов",
      description: "Фонд для покупки и перепродажи дистрессовых активов через мировые аукционы",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: ["США", "ЕС", "ОАЭ", "Азия", "Латинская Америка"],
    },
  ],
};

/** JSON-LD: FAQPage — частые вопросы о фонде */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Что такое дистрессовые активы?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Дистрессовые активы — имущество, продаваемое с аукционов со скидкой 10–70% от рыночной стоимости: недвижимость, автомобили, оборудование, бизнесы. Источники: банкротства, конфискат, залоговое имущество, судебные торги.",
      },
    },
    {
      "@type": "Question",
      "name": "Сколько стран и аукционов охватывает фонд?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": `Фонд анализирует ${stats.platforms} аукционных платформ в ${stats.countries} странах: США, Испания, Португалия, ОАЭ, Грузия, Армения, Кыргызстан, Казахстан, Украина, Турция, Австралия, Германия, Великобритания, Польша, Италия, Япония, Китай и другие. Регионы мира от Americas до Африки.`,
      },
    },
    {
      "@type": "Question",
      "name": "Какие типы активов доступны на аукционах?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "16 категорий: жилая и коммерческая недвижимость, земля, легковые авто, грузовики и спецтехника, авиа и водный транспорт, оборудование, производственные линии, с/х активы, долги физических и юридических лиц, ценные бумаги, интеллектуальная собственность, бизнесы, ТМЦ, конфискат.",
      },
    },
    {
      "@type": "Question",
      "name": "Какой минимальный вход для участия в торгах?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Минимальный вход — $5K на первой фазе (2025–2026). Депозит обычно 10–20% от стоимости лота. На фазе масштабирования (2028+) бюджет от $1M+. ROI первой фазы 30–70%, целевой IRR 20–35%.",
      },
    },
    {
      "@type": "Question",
      "name": "Какие юридические лица можно использовать для участия?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "13 типов: местная LLC, SPV-дочка, Панама, Каймановы острова, BVI, Сейшелы, ОАЭ Free Zone, Кипр, Delaware LLC, Гонконг, Сингапур, Грузия VZP, физлицо. Выбор зависит от страны актива и налоговой стратегии. 7 юрисдикций для регистрации фонда.",
      },
    },
    {
      "@type": "Question",
      "name": "Нужны ли местные агенты для участия в торгах?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "В большинстве стран — обязательно или рекомендуется. 6 типов агентов: лицензированный аукционный брокер, адвокат/нотариус, local sponsor, таможенный брокер, bidder service, нотариус. Стоимость от $200 до $30K/год в зависимости от страны и типа актива.",
      },
    },
  ],
};

/** JSON-LD: BreadcrumbList — навигационные хлебные крошки */
const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Главная",
      "item": SITE_URL,
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Платформы",
      "item": `${SITE_URL}/#platforms`,
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Рейтинг стран",
      "item": `${SITE_URL}/#ratings`,
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "Оффшорная стратегия",
      "item": `${SITE_URL}/#offshore`,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="canonical" href={SITE_URL} />
        <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="DAF International" />
        <meta name="application-name" content="DAF International" />
        <meta name="msapplication-TileColor" content="#1a1d2e" />
        <meta name="rating" content="general" />
        <meta name="revisit-after" content="7 days" />
        <meta name="language" content="Russian" />
        {/* Analytics disabled for the sandbox preview. */}
        {/* JSON-LD: основной блок (WebSite, Organization, WebPage, FinancialProduct) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* JSON-LD: FAQPage */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        {/* JSON-LD: BreadcrumbList */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      </head>
      <body
        className="antialiased bg-background text-foreground"
      >
        <ThemeProvider>
          {children}
          <ServiceWorkerRegister />
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
