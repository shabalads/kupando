import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { Viewport } from "next";
import { LanguageProvider } from "@/components/LanguageProvider";
import PwaRegister from "@/components/PwaRegister";
import MobileAppBar from "@/components/MobileAppBar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Kupando – nákupy bez hranic",
  description:
    "Připravovaná služba pro porovnání celého nákupního košíku v Česku a Bavorsku včetně nákladů na cestu.",
  openGraph: {
    title: "Kupando – nákupy bez hranic",
    description:
      "Porovnejte konkrétní nákupní seznamy v Česku i Bavorsku, včetně reálných nákladů na cestu.",
    locale: "cs_CZ",
    type: "website",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Kupando",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#E0204A",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="cs" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full pb-[58px] sm:pb-0">
        <LanguageProvider>
          {children}
          <PwaRegister />
          <MobileAppBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
