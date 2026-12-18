import type { Metadata, Viewport } from "next";
import { Inter, Caveat } from "next/font/google";
import "./globals.css";
import Background from "@/components/Background";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["600"], variable: "--font-caveat", display: "swap" });

const SITE_TITLE = "Abdisalam Mohamed Muhumed — Portfolio";
const SITE_DESCRIPTION = "Full-Stack Software Engineer & AI Enthusiast based in Borama, Somaliland.";
// Share preview (1200×630) with the profile photo, used by WhatsApp, LinkedIn, X, Facebook…
const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: "Abdisalam Mohamed Muhumed — Full-Stack Software Engineer & AI Enthusiast" };

export const metadata: Metadata = {
  metadataBase: new URL("https://www.abdisalam.me"),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Abdisalam Mohamed Muhumed",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  // Cropped from the profile photo (public/favicon.ico has 16, 32 and 48 px)
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#071012" },
    { media: "(prefers-color-scheme: light)", color: "#f3f7f7" },
  ],
};

// Apply the saved theme before paint (no flash)
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t;}catch(e){}`;

// Listen before the image is parsed, so even a cached portrait can reveal
// server-rendered content without waiting for React to hydrate.
const portraitScript = `(function(){
  if(location.pathname !== '/' || (location.hash && location.hash !== '#home')) return;
  var root = document.documentElement;
  root.setAttribute('data-portrait-pending','');
  function finish(){
    root.removeAttribute('data-portrait-pending');
    document.removeEventListener('load',ready,true);
    document.removeEventListener('error',ready,true);
    clearTimeout(timer);
  }
  function ready(e){
    if(e.target instanceof HTMLImageElement && e.target.matches('#home .hero__photo img')) finish();
  }
  var timer = setTimeout(finish,3000);
  document.addEventListener('load',ready,true);
  document.addEventListener('error',ready,true);
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + portraitScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Background />
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
