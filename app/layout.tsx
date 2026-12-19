import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import RouteTransitionProvider from "./components/routeTransition";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agung Nurdiansyah — Fullstack Developer",
  description:
    "Portfolio of Agung Nurdiansyah (Yasya), a Fullstack Web Developer building fast, scalable, and thoughtfully designed digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body
        suppressHydrationWarning
        className="min-h-full md:cursor-none bg-stone-100 flex flex-col overflow-x-clip font-sans"
      >
        <RouteTransitionProvider>{children}</RouteTransitionProvider>
      </body>
    </html>
  );
}
