import type { Metadata } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import { loaderStickers } from "@/components/sites/sayani/data";
import { Cursor } from "@/components/sites/sayani/Cursor";
import { Loader } from "@/components/sites/sayani/Loader";
import { PageTransition } from "@/components/sites/sayani/PageTransition";
import { Ripple } from "@/components/sites/sayani/Ripple";
import { SmoothScroll } from "@/components/sites/sayani/SmoothScroll";

const switzer = localFont({
  src: [
    { path: "../../public/sites/sayani/fonts/switzer-300.woff2", weight: "300", style: "normal" },
    { path: "../../public/sites/sayani/fonts/switzer-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/sites/sayani/fonts/switzer-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/sites/sayani/fonts/switzer-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-switzer",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://adm04.github.io"),
  referrer: "strict-origin-when-cross-origin",
  title: "Sayani Ghosh — Graphic & Visual Designer, Kolkata",
  description:
    "Portfolio of Sayani Ghosh, a graphic and visual designer in Kolkata. Ad creatives, social media, e-commerce graphics, logos and print.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${switzer.variable} antialiased`}>
      {/* Extensions (e.g. ColorZilla) add attributes to <body> before hydration. */}
      <body style={{ background: "#f5f3ef" }} suppressHydrationWarning>
        <SmoothScroll />
        <Loader stickers={loaderStickers} />
        <Cursor />
        <Ripple />
        <PageTransition />
        {children}
      </body>
    </html>
  );
}
