import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "プロンプト辞典｜コピペで使えるAIプロンプト集",
    template: "%s｜プロンプト辞典",
  },
  description:
    "ChatGPT・Claude・Gemini対応。コピペで使えるAIプロンプトを用途別・ツール別に整理。初心者から上級者まで、仕事に使えるプロンプトが見つかる。",
  metadataBase: new URL("https://prompt-jiten.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "プロンプト辞典｜コピペで使えるAIプロンプト集",
    description:
      "ChatGPT・Claude・Gemini対応。コピペで使えるAIプロンプトを用途別・ツール別に整理。初心者から上級者まで、仕事に使えるプロンプトが見つかる。",
    url: "https://prompt-jiten.com",
    siteName: "プロンプト辞典",
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "プロンプト辞典｜コピペで使えるAIプロンプト集",
    description:
      "ChatGPT・Claude・Gemini対応。コピペで使えるAIプロンプトを用途別・ツール別に整理。初心者から上級者まで、仕事に使えるプロンプトが見つかる。",
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "プロンプト辞典",
  url: "https://prompt-jiten.com",
  description:
    "ChatGPT・Claude・Gemini対応。コピペで使えるAIプロンプトを用途別・ツール別に整理。",
  inLanguage: "ja",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-neutral-50 text-neutral-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
