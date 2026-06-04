import type { Metadata } from "next";
import { Playfair_Display, EB_Garamond, Lora, Noto_Sans } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SkipLink from "@/components/layout/SkipLink";
import { baseMetadata } from "@/data/navigation";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-heading-alt",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const notoSans = Noto_Sans({
  subsets: ["latin"],
  variable: "--font-ui",
  display: "swap",
});

export const metadata: Metadata = baseMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${ebGaramond.variable} ${lora.variable} ${notoSans.variable}`}
    >
      <head>
        <meta name="theme-color" content="#FFFBF5" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HealthAndBeautyBusiness",
              name: "Ayurveda.Tech",
              url: "https://ayurveda.tech",
              email: "support@ayurveda.tech",
              description: "Ancient Wisdom for Modern Wellness — Online Ayurvedic Consultations",
              areaServed: "Worldwide",
              medicalSpecialty: "Ayurvedic Medicine",
            }),
          }}
        />
        <noscript>{`
          <style>
            main > div[hidden] { display: block !important; }
            [style*="opacity: 0"], [style*="opacity:0"] { opacity: 1 !important; transform: none !important; }
          </style>
        `}</noscript>
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--color-surface)] text-[var(--color-text-primary)] antialiased">
        <SkipLink />
        <Navbar />
        <main id="main-content" className="flex-1 pt-16 md:pt-20">
          {children}
        </main>
        <Footer />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Fallback: ensure SSR content is visible if RSC streaming fails
              // Delay to allow React hydration to complete first
              setTimeout(function() {
                try {
                  var main = document.getElementById('main-content');
                  if (main) {
                    var hidden = main.querySelectorAll('[hidden]');
                    hidden.forEach(function(el) { el.removeAttribute('hidden'); });
                  }
                } catch(e) {}
              }, 1500);
            `,
          }}
        />
      </body>
    </html>
  );
}
