import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Pinyon_Script } from "next/font/google";
import { CONFIG } from "@/lib/config";
import "./globals.css";

const script = Pinyon_Script({ weight: "400", subsets: ["latin"], variable: "--font-script" });
const serif = Cormorant_Garamond({ weight: ["300", "400", "500", "600"], style: ["normal", "italic"], subsets: ["latin"], variable: "--font-serif" });
const sans = Jost({ weight: ["300", "400", "500"], subsets: ["latin"], variable: "--font-sans" });

/** Dirección base para las imágenes de Open Graph */
function urlBase(): URL {
  if (CONFIG.urlSitio) return new URL(CONFIG.urlSitio);
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL("http://localhost:3000");
}

export async function generateMetadata(): Promise<Metadata> {
  const { titulo, descripcion } = CONFIG.textos.metadatos;
  return {
    metadataBase: urlBase(),
    title: titulo,
    description: descripcion,
    openGraph: {
      title: titulo,
      description: descripcion,
      type: "website",
      locale: "es_MX",
      siteName: titulo,
    },
    twitter: { card: "summary_large_image", title: titulo, description: descripcion },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#E4EEF5",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${script.variable} ${serif.variable} ${sans.variable}`}>
      <body>
        {/* Sin JavaScript no hay sobre ni animaciones: se muestra todo directamente */}
        <noscript>
          <style>{"[data-entrada],.reveal{opacity:1!important;transform:none!important}header svg *{stroke-dashoffset:0!important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
