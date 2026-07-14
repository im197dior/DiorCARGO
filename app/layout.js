import { Orbitron, Rajdhani, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const rajdhani = Rajdhani({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jbMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata = {
  title: "CARGO-OS // YoʻlKargo — kiber-logistika platformasi",
  description:
    "Yuk va transportni real vaqtda kuzatuvchi raqamli logistika tizimi: avtomobil, temir yoʻl va xalqaro yuk tashish.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="uz"
      className={`${orbitron.variable} ${rajdhani.variable} ${jbMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
