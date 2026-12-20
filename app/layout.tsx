import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import ServiceWorkerRegister from "@/app/components/ServiceWorkerRegister";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wakutan.vercel.app"),


  title: {
    default: "わくたん",
    template: "%s｜わくたん",
  },

  description:
    "4歳〜6歳向け無料知育ドリル。毎日10問・無料・印刷OK。",

  openGraph: {
    title: "わくたん",
    description: "4歳〜6歳向け無料知育ドリル",
    url: "https://wakutan.vercel.app",
    siteName: "わくたん",
    locale: "ja_JP",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "わくたん" }],
  },

  twitter: {
    card: "summary_large_image",
    title: "わくたん",
    description: "4歳〜6歳向け無料知育ドリル",
    images: ["/og.png"],
  },

  robots: {
    index: true,
    follow: true,
  },

  verification: {
    google: "KYZp6leIoJkmXQipodIUtUhXTopgEfgqFiQ7eJZuRZA",
  },

  // AdSenseのサイト所有確認用（アカウントの発行元IDを meta でも宣言しておく）
  other: {
    "google-adsense-account": "ca-pub-4630812027939211",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="わくたん 新着記事"
          href="/feed.xml"
        />
      </head>
      <body className="bg-yellow-50 text-gray-800 min-h-screen flex flex-col">

        <ServiceWorkerRegister />

        {/* AdSense */}
        <Script
          strategy="afterInteractive"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4630812027939211"
          crossOrigin="anonymous"
        />

        {/* Organization 構造化データ */}
        <Script
          id="organization-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "わくたん",
              url: "https://wakutan.vercel.app",
              email: "wakutan.info@gmail.com",
              description: "4〜6歳向けの無料知育ドリルと、家庭学習・知育の記事を公開している個人運営のサイトです。",
            }),
          }}
        />

        {/* WebSite 構造化データ */}
        <Script
          id="website-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "わくたん",
              url: "https://wakutan.vercel.app",
            }),
          }}
        />

        {/* ヘッダー */}
        <header className="bg-white border-b shadow-sm print-hide">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

            <Link
              href="/"
              className="text-2xl font-extrabold text-orange-600"
            >
              🌈 わくたん
            </Link>

            <nav className="flex gap-4 text-sm font-semibold">
              <Link href="/4">4さい</Link>
              <Link href="/5">5さい</Link>
              <Link href="/6">6さい</Link>
              <Link href="/narai-shindan">習い事診断</Link>
              <Link href="/game">🐣ゲーム</Link>
              <Link href="/articles">記事一覧</Link>
              <Link href="/favorites">⭐</Link>
              <Link href="/review">📌</Link>
              <Link href="/search">🔍</Link>
            </nav>

          </div>
        </header>

        <main className="flex-1">
          {children}
        </main>

        {/* フッター */}
        <footer className="bg-white border-t mt-20 print-hide">
          <div className="max-w-6xl mx-auto px-6 py-10">

            <div className="grid md:grid-cols-[1fr_2fr] gap-8">

              <div>
                <h3 className="text-xl font-bold mb-2">
                  🌈 わくたん
                </h3>

                <p className="text-gray-600">
                  わくわくたんけんたい
                </p>

                <p className="text-gray-600">
                  4〜6歳向け無料知育ドリル
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2 text-sm content-start">
                <Link href="/about">わくたんについて</Link>
                <Link href="/editorial-policy">編集方針</Link>
                <Link href="/narai-shindan">習い事診断</Link>
                <Link href="/articles">記事一覧</Link>
                <Link href="/ohanashi">お話クイズ</Link>
                <Link href="/favorites">お気に入り</Link>
                <Link href="/review">ふくしゅうリスト</Link>
                <Link href="/search">サイト内検索</Link>
                <Link href="/sitemap">サイトマップ</Link>
                <a href="/feed.xml">RSS</a>
                <Link href="/privacy-policy">プライバシーポリシー</Link>
                <Link href="/terms">利用規約</Link>
                <Link href="/contact">お問い合わせ</Link>
              </div>

            </div>

            <div className="border-t mt-8 pt-6 text-center text-sm text-gray-500">
              © 2026 わくたん
            </div>

          </div>
        </footer>

      </body>
    </html>
  );
}