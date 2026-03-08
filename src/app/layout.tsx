import type { Metadata } from "next";
import { Bebas_Neue, Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Можем — AI Content Generation",
  description: "Генерируем видео, картинки, аватары и любой контент. Премиальная AI-студия.",
  keywords: ["Можем", "AI Video", "Video Generation", "AI Studio", "Image Generation", "Avatar"],
  authors: [{ name: "Можем" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Можем — AI Content Generation",
    description: "Генерируем видео, картинки, аватары и любой контент.",
    url: "https://mozhem.studio",
    siteName: "Можем",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${bebas.variable} ${inter.variable} ${playfair.variable} ${cormorant.variable} antialiased bg-black text-white overflow-x-hidden`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
