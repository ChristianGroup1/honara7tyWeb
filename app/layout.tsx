import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import type { ReactNode } from "react";
import Analytics from "./components/Analytics";
import { SITE_URL } from "./lib/site";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-cairo",
});

const GTM_ID = "GTM-KGMT7HMK";
const META_PIXEL_ID = "1822233249133996";

export const viewport: Viewport = {
  themeColor: "#0a1124",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "هنا راحتى Honara7ty | وقتك اليومي مع الله",
    template: "%s | هنا راحتى Honara7ty",
  },
  description:
    "تطبيق هنا راحتى يساعدك على حفظ آيات ومقاطع من الكتاب المقدس، والالتزام بالخلوة الروحية اليومية، ومتابعة تقدمك بالنجوم والشارات.",
  keywords: [
    "Honara7ty",
    "الوحدة اليومية",
    "وقت الرب",
    "قراءة الكتاب المقدس",
    "حفظ الكتاب المقدس",
    "تطبيق مسيحي",
    "الخلوة الروحية",
    "حفظ الآيات",
    "devotional app",
  ],
  applicationName: "Honara7ty",
  authors: [{ name: "Fady Khayrat" }],
  creator: "Fady Khayrat",
  publisher: "Honara7ty",
  category: "Religion & Spirituality",
  alternates: {
    canonical: "/",
    languages: {
      "ar-EG": "/",
      "x-default": "/",
    },
  },
  manifest: "/manifest.webmanifest",
  itunes: {
    appId: "6799511461",
    appArgument: SITE_URL,
  },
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
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: SITE_URL,
    siteName: "Honara7ty",
    title: "Honara7ty | وقتك اليومي مع الله",
    description:
      "احفظ آيات الكتاب المقدس، التزم بخلوّتك اليومية، وتابع تقدمك بطريقة بسيطة ومُشجعة.",
    images: [
      {
        url: "/images/play/feature_graphic_1024x500.png",
        width: 1024,
        height: 500,
        alt: "هنا راحتى — وقت هادئ مع كلمة الله كل يوم",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Honara7ty | وقتك اليومي مع الله",
    description:
      "احفظ آيات الكتاب المقدس، التزم بخلوّتك اليومية، وتابع تقدمك بالنجوم والشارات.",
    images: ["/images/play/feature_graphic_1024x500.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script
          id="google-tag-manager"
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                window.dataLayer = window.dataLayer || [];
                window.dataLayer.push({
                  "gtm.start": Date.now(),
                  event: "gtm.js",
                });

                var script = document.createElement("script");
                script.async = true;
                script.src = "https://www.googletagmanager.com/gtm.js?id=${GTM_ID}";
                document.head.appendChild(script);
              })();
            `,
          }}
        />
        <script
          id="meta-pixel"
          dangerouslySetInnerHTML={{
            __html: `
              (function (window, document) {
                if (window.fbq) return;

                var fbq = window.fbq = function () {
                  if (fbq.callMethod) {
                    fbq.callMethod.apply(fbq, arguments);
                  } else {
                    fbq.queue.push(arguments);
                  }
                };

                if (!window._fbq) window._fbq = fbq;
                fbq.push = fbq;
                fbq.loaded = true;
                fbq.version = "2.0";
                fbq.queue = [];

                var script = document.createElement("script");
                script.async = true;
                script.src = "https://connect.facebook.net/en_US/fbevents.js";
                document.head.appendChild(script);
              })(window, document);

              window.fbq("init", "${META_PIXEL_ID}");
              window.fbq("track", "PageView");
            `,
          }}
        />
      </head>
      <body className={cairo.variable}>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height={0}
            width={0}
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var theme = localStorage.getItem("theme");
                if (
                  theme === "dark" ||
                  (!theme && matchMedia("(prefers-color-scheme: dark)").matches)
                ) {
                  document.documentElement.setAttribute("data-theme", "dark");
                }
              } catch (error) {}
            `,
          }}
        />
        <noscript>
          <img
            height={1}
            width={1}
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
