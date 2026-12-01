import type { Metadata, Viewport } from "next";
import { Galada, Inter, Manrope, Outfit } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600"] });
const galada = Galada({ variable: "--font-galada", subsets: ["latin"], weight: "400" });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["400", "500", "700"] });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], weight: ["400", "700", "900"] });

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the real domain once the site is online
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Bulla Soda Light | Pur zéro, pure fraîcheur",
  description: "Découvrez le goût vif et net de Bulla Soda Light. Zéro sucre, zéro compromis.",
  openGraph: {
    title: "Bulla Soda Light | Pur zéro, pure fraîcheur",
    description: "Zéro sucre, zéro compromis. La fraîcheur réinventée dans chaque bulle.",
    images: ["/assets/can-cherry.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#17030a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${inter.variable} ${galada.variable} ${manrope.variable} ${outfit.variable}`}>
      <body>
        <div className="bg-layer" aria-hidden />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
