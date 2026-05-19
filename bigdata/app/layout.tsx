import type { Metadata } from "next";
import { Lora, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Implementasi MongoDB untuk Analisis Transaksi E-Commerce | Muh. Aldy Rasyidiq Ridwan",
  description:
    "Demonstrasi implementasi MongoDB untuk analisis transaksi e-commerce menggunakan Command Prompt secara full tanpa GUI — studi kasus big data oleh Muh. Aldy Rasyidiq Ridwan (NIM: 220907502076).",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${lora.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
