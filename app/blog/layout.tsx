import A8Banner from "@/app/components/A8Banner";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
      {children}
      {/* 全記事共通：記事の下に広告バナー（A8.net） */}
      <A8Banner />
    </main>
  );
}
