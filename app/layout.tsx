import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Premium Coffee - Artisan Roasted Coffee Beans",
  description: "Discover premium artisan coffee with our hand-roasted beans. Experience the perfect blend of flavor and aroma in every cup.",
  keywords: "coffee, artisan coffee, roasted beans, premium coffee",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col font-inter bg-gradient-to-br from-[#2C1810] via-[#8B4513] to-[#D2691E] text-[#FEF5E6]">{children}</body>
    </html>
  );
}
