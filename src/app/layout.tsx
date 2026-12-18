import type { Metadata, Viewport } from "next";
import { Playfair_Display, Manrope, DM_Mono } from "next/font/google";
import "./globals.css";

/* ---------------------------------------------------------------
   Type system — defined once, reused everywhere via Tailwind
   font-display / font-sans / font-mono utilities.
   --------------------------------------------------------------- */
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aurelia-estates.vercel.app"),
  title: {
    default: "Aurelia Estates — Rare Homes, Privately Held",
    template: "%s · Aurelia Estates",
  },
  description:
    "Aurelia Estates is a private brokerage for villas, penthouses and waterfront homes across Europe, the Middle East, Asia and the Americas. Nine residences currently held off-market and on-plate.",
  keywords: [
    "luxury real estate",
    "waterfront villas",
    "penthouse brokerage",
    "private homes",
    "Aurelia Estates",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aurelia-estates.vercel.app",
    siteName: "Aurelia Estates",
    title: "Aurelia Estates — Rare Homes, Privately Held",
    description:
      "Villas, penthouses and waterfront estates, catalogued and represented with discretion. Browse the current plate.",
    images: [
      {
        url: "/images/hero-estate.jpg",
        width: 1536,
        height: 1024,
        alt: "A cliffside estate at golden hour",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurelia Estates — Rare Homes, Privately Held",
    description:
      "Villas, penthouses and waterfront estates, catalogued and represented with discretion.",
    images: ["/images/hero-estate.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F1E7" },
    { media: "(prefers-color-scheme: dark)", color: "#0A1F1B" },
  ],
  width: "device-width",
  initialScale: 1,
};

/* No-flash theme: runs before first paint, so the paper never blinks. */
const themeScript = `(function(){try{var t=localStorage.getItem("aurelia-theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",d?"dark":"light");document.documentElement.style.colorScheme=d?"dark":"light";}catch(e){document.documentElement.setAttribute("data-theme","light");}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${manrope.variable} ${dmMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-surface font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
