import type { Metadata } from "next";
import Link from "next/link";
import OhanashiPlayer from "./OhanashiPlayer";
import { OHANASHI_STORIES } from "@/lib/ohanashi";

export const metadata: Metadata = {
  title: "お話を聞いて答えるクイズ｜幼児向け聞き取りクイズ（音声つき・無料）",
  description:
    "短いお話を音声で聞いて、内容を覚えているか答える幼児向けの聞き取りクイズ。誰が・何を・どこで・色や数など、お話の細部を問う選択式の問題で、聞く力と記憶力を育てます。4歳・5歳・6歳向け、無料です。",
  alternates: {
    canonical: "/ohanashi",
  },
};

export default function OhanashiPage() {
  return (
    <main className="min-h-screen bg-teal-50">
      <div className="max-w-3xl mx-auto px-4 py-6 sm:py-8">
        <div className="bg-white rounded-3xl shadow p-6 sm:p-8 mb-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-teal-700 leading-tight mb-3">
            🎧 おはなしを きいて こたえる クイズ
          </h1>
          <p className="leading-8 text-gray-700">
            みじかい おはなしを 音で きいて、おぼえているか クイズに こたえます。
            「だれが？」「なに色？」「いくつ？」など、おはなしの 中身を 思い出して こたえる、
            聞き取りの れんしゅうです。
          </p>
          <p className="leading-8 text-gray-700 mt-2">
            おはなしは {OHANASHI_STORIES.length}本、それぞれ {OHANASHI_STORIES[0].durationLabel}ほど。
            ボタンを おすと 音が 流れるので、お子さんと いっしょに 聞いてください。
          </p>
        </div>

        <OhanashiPlayer />

        <h2 className="text-2xl font-bold mt-12 mb-4 bg-yellow-100 border-l-8 border-teal-400 p-3 rounded-r-xl">
          👨‍👩‍👧 保護者の方へ
        </h2>
        <div className="bg-white rounded-2xl p-5 leading-8 space-y-3 mb-6">
          <p>
            「お話を聞いて答える」問題は、小学校の授業や入学後の聞き取り学習につながる、耳で聞いて内容を保持する力（聞く力・ワーキングメモリ）を使う練習です。
            わくたんのお話はすべてオリジナルで、1本約1分半と短く、色・数・順番などの具体的な細部をちりばめてあります。
          </p>
          <ul className="list-disc ml-6 space-y-1">
            <li>間違えても大丈夫です。このクイズには罰や減点はなく、解説を読んで「そうだった」と思い出すこと自体が練習になります。</li>
            <li>分からなくなったら、何度でも聞き直してかまいません。繰り返し聞くことで、聞き取る細部が増えていきます。</li>
            <li>答えたあとに「どうして分かったの？」「どの場面だった？」と会話を広げると、お話の理解がさらに深まります。</li>
            <li>音が出ます。周りの環境に合わせて、音量の調整をお願いします。</li>
          </ul>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-8">
          <Link href="/game">
            <div className="bg-gradient-to-r from-amber-100 to-orange-200 rounded-3xl px-6 py-5 shadow hover:shadow-lg transition h-full">
              <p className="text-xl font-extrabold text-orange-800">🐣 いきものゲーム</p>
              <p className="text-sm text-orange-900 mt-1">
                クイズに答えて生き物を育てるゲームモードも、あわせてどうぞ。
              </p>
            </div>
          </Link>
          <Link href="/5">
            <div className="bg-white rounded-3xl px-6 py-5 shadow hover:shadow-lg transition h-full border-2 border-teal-200">
              <p className="text-xl font-extrabold text-teal-700">✏️ 毎日のドリル</p>
              <p className="text-sm text-gray-600 mt-1">
                4歳・5歳・6歳向けの無料ドリルは、トップページの年齢別ページから。
              </p>
            </div>
          </Link>
        </div>

        <p className="text-center mt-8">
          <Link href="/" className="text-blue-600 underline font-bold">
            ← トップページへ もどる
          </Link>
        </p>
      </div>
    </main>
  );
}
