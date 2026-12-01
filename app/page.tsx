import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import TodayEncouragement from "@/app/components/TodayEncouragement";

export const metadata: Metadata = {
  title: "4歳〜6歳向け無料知育ドリル",
  description:
    "4歳〜6歳向け無料知育ドリル。毎日10問・印刷OK。算数・論理・ひらがな・パターン認識を楽しく学べます。",

  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main>

      {/* 運営者より：トップの目立つ位置に、運営者の情報への入口を置く */}
      <aside aria-label="運営者より" className="print-hide max-w-6xl mx-auto px-6 pt-4">
        <p className="rounded-2xl bg-[#12243b] px-5 py-3 text-sm leading-7 text-slate-300">
          <span className="font-bold text-slate-100">運営者より：</span>{" "}
          <Link href="/about#reason" className="inline-block whitespace-nowrap underline underline-offset-4 decoration-slate-400 hover:text-white hover:decoration-white">
            「わくたん」を作った理由
          </Link>
          {" ・ "}
          <Link href="/about#operator" className="inline-block whitespace-nowrap underline underline-offset-4 decoration-slate-400 hover:text-white hover:decoration-white">
            運営者情報
          </Link>
          {" ・ "}
          <Link href="/blog/how-4year-learn" className="underline underline-offset-4 decoration-slate-400 hover:text-white hover:decoration-white">
            4歳の勉強はどこまで？わが家の場面から
          </Link>
        </p>
      </aside>

      {/* ヒーロー */}
      <section className="max-w-6xl mx-auto px-6 py-6">

        <div className="relative bg-gradient-to-r from-yellow-100 to-orange-100 rounded-3xl px-8 py-6 shadow-lg overflow-hidden">

          <span className="wt-sparkle absolute top-4 right-8 text-2xl select-none" aria-hidden="true">✨</span>
          <span className="wt-sparkle absolute top-14 right-20 text-lg select-none" aria-hidden="true">⭐</span>
          <span className="wt-sparkle absolute bottom-4 right-10 text-xl select-none" aria-hidden="true">✨</span>

          <div className="flex items-center gap-4 mb-3">
            <div className="wt-float wt-icon-badge bg-white w-12 h-12 text-2xl shadow-md shrink-0">
              🌈
            </div>

            <div>
              <h1 className="text-3xl font-extrabold text-orange-700 leading-tight">
                わくたん
              </h1>
              <p className="text-base text-orange-800">
                ～わくわくたんけんたい👷～
              </p>
            </div>
          </div>

          <p className="text-xl font-bold leading-snug mb-2">
            4〜6歳の「考える力」を育てる無料知育ドリル
          </p>

          <p className="text-base leading-7">
            算数・論理・パターン認識・ひらがなを毎日10問、印刷して楽しく学べます。
            年齢別・カテゴリ別に幅広いジャンルのオリジナル問題を無料で公開しています。
          </p>

        </div>

      </section>

      {/* ゲームモードへの入口 */}
      <section className="max-w-6xl mx-auto px-6 mb-10 print-hide">
        <Link href="/game">
          <div className="bg-gradient-to-r from-amber-100 to-orange-200 rounded-3xl px-8 py-6 shadow-lg hover:shadow-xl transition">
            <div className="flex items-center gap-4">
              <div className="text-5xl shrink-0">🐣</div>
              <div>
                <h2 className="text-2xl font-extrabold text-orange-800 leading-tight">
                  新登場！いきものゲーム
                </h2>
                <p className="text-base text-orange-900 mt-1">
                  クイズに答えて「わくポン」をあつめ、たまごを孵化させて生き物を育てよう。全16種類の図鑑つき・無料
                </p>
              </div>
              <div className="ml-auto text-orange-700 font-extrabold text-lg shrink-0">▶ あそぶ</div>
            </div>
          </div>
        </Link>
      </section>

      {/* 今日のドリル */}
      <section className="max-w-6xl mx-auto px-6 mb-14">

        <h2 className="text-3xl font-bold mb-6">
          🎯 今日のドリル
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          <Link href="/4">

            <div className="bg-white rounded-3xl shadow p-6 hover:shadow-xl transition">

              <div className="text-5xl mb-3">
                🧸
              </div>

              <h3 className="text-2xl font-bold">
                4さい
              </h3>

              <p className="mt-2 text-gray-600">
                はじめての知育ドリル
              </p>

              <div className="mt-4 text-xs text-gray-500 space-y-1">
                <p>✅ 5ジャンルの問題</p>
                <p>📅 毎日更新</p>
                <p>🖨️ 無料で印刷OK</p>
              </div>

            </div>

          </Link>

          <Link href="/5">

            <div className="bg-white rounded-3xl shadow p-6 hover:shadow-xl transition">

              <div className="text-5xl mb-3">
                🚀
              </div>

              <h3 className="text-2xl font-bold">
                5さい
              </h3>

              <p className="mt-2 text-gray-600">
                考える力を伸ばそう
              </p>

              <div className="mt-4 text-xs text-gray-500 space-y-1">
                <p>✅ 5ジャンルの問題</p>
                <p>📅 毎日更新</p>
                <p>🖨️ 無料で印刷OK</p>
              </div>

            </div>

          </Link>

          <Link href="/6">

            <div className="bg-white rounded-3xl shadow p-6 hover:shadow-xl transition">

              <div className="text-5xl mb-3">
                🎓
              </div>

              <h3 className="text-2xl font-bold">
                6さい
              </h3>

              <p className="mt-2 text-gray-600">
                小学校準備ドリル
              </p>

              <div className="mt-4 text-xs text-gray-500 space-y-1">
                <p>✅ 5ジャンルの問題</p>
                <p>📅 毎日更新</p>
                <p>🖨️ 無料で印刷OK</p>
              </div>

            </div>

          </Link>

        </div>

      </section>      

      <div className="max-w-3xl mx-auto px-6">
        <TodayEncouragement />
      </div>

      {/* 習い事診断 */}
      <section className="max-w-6xl mx-auto px-6 mb-14">

        <Link href="/narai-shindan">
          <div className="relative bg-gradient-to-r from-orange-100 to-yellow-100 rounded-3xl px-8 py-8 shadow-lg hover:shadow-xl transition overflow-hidden">

            <div className="flex flex-wrap items-center gap-6">

              <div className="wt-float wt-icon-badge bg-white w-16 h-16 text-4xl shadow-md shrink-0">
                🧭
              </div>

              <div className="flex-1 min-w-[240px]">
                <div className="text-xs font-bold text-orange-600 mb-1">
                  NEW・無料診断
                </div>

                <h2 className="text-2xl font-extrabold text-orange-700 mb-2">
                  わくたん習い事診断
                </h2>

                <p className="text-gray-700">
                  何を習わせるかの前に、何を大切にしたいか考えてみよう。
                  目的・興味・性格・家庭の条件から、お子さんに合いそうな習い事TOP3を無料診断。
                </p>
              </div>

              <div className="shrink-0 bg-orange-500 text-white px-6 py-3 rounded-xl font-bold wt-btn-pop">
                診断してみる →
              </div>

            </div>

          </div>
        </Link>

      </section>

      {/* ドリルのイメージ */}
      <section className="max-w-6xl mx-auto px-6 mb-14">

        <h2 className="text-3xl font-bold mb-6">
          🖼️ ドリルのイメージ
        </h2>

        <p className="text-gray-600 mb-6">
          実際の問題や、印刷したときのイメージはこんな感じです。
        </p>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white rounded-2xl shadow overflow-hidden">
            <Image
              src="/samples/sample-sansu.png"
              alt="さんすうドリルの問題見本"
              width={900}
              height={700}
              className="w-full h-auto"
            />
            <p className="p-4 text-sm text-gray-600">
              🔢 さんすうもんだいの見本
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow overflow-hidden">
            <Image
              src="/samples/sample-pattern.png"
              alt="パターン・ろんりドリルの問題見本"
              width={900}
              height={700}
              className="w-full h-auto"
            />
            <p className="p-4 text-sm text-gray-600">
              🔷 パターン・ろんりもんだいの見本
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow overflow-hidden">
            <Image
              src="/samples/sample-print.png"
              alt="印刷したときのレイアウト見本"
              width={900}
              height={700}
              className="w-full h-auto"
            />
            <p className="p-4 text-sm text-gray-600">
              🖨️ 印刷したときのレイアウト見本
            </p>
          </div>

        </div>

      </section>

      {/* おすすめ記事 */}
      <section className="max-w-6xl mx-auto px-6 mb-14">

        <h2 className="text-3xl font-bold mb-6">
          🔥 おすすめ記事
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <Link
            href="/blog/how-4year-learn"
            className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <h3 className="font-bold text-lg mb-2">
              🧸 4歳の勉強はどこまで？教え方のコツ
            </h3>
            <p className="text-gray-600 text-sm">
              4歳は文字を書くことより「考える遊び」が大切な時期です。
              好奇心を伸ばす家庭での関わり方を、具体例つきで紹介します。
            </p>
          </Link>

          <Link
            href="/blog/how-5year-learn"
            className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <h3 className="font-bold text-lg mb-2">
              🚀 5歳の学び方
            </h3>
            <p className="text-gray-600 text-sm">
              数や文字への理解が進む5歳は、考える力がぐんぐん伸びる時期。
              家庭で取り入れやすい学び方のポイントをまとめました。
            </p>
          </Link>

          <Link
            href="/blog/how-6year-learn"
            className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <h3 className="font-bold text-lg mb-2">
              🎓 6歳の学び方
            </h3>
            <p className="text-gray-600 text-sm">
              小学校入学を控えた6歳。先取り学習よりも大切な、
              学びの土台づくりについて解説します。
            </p>
          </Link>

          <Link
            href="/blog/school-preparation"
            className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <h3 className="font-bold text-lg mb-2">
              🎒 小学校入学前に身につけたい力
            </h3>
            <p className="text-gray-600 text-sm">
              学用品の準備だけでなく、話を聞く力・自分で考える力など、
              本当に大切な入学準備について紹介します。
            </p>
          </Link>

          <Link
            href="/blog/print-learning"
            className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <h3 className="font-bold text-lg mb-2">
              📚 プリント学習のメリット
            </h3>
            <p className="text-gray-600 text-sm">
              紙に書いて取り組むプリント学習ならではの効果と、
              画面学習との違いについて解説します。
            </p>
          </Link>

          <Link
            href="/blog/why-drill"
            className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <h3 className="font-bold text-lg mb-2">
              🧠 なぜドリル学習が効果的？
            </h3>
            <p className="text-gray-600 text-sm">
              「幼児にドリルは早い？」という疑問に、
              考える力や学習習慣との関係から答えます。
            </p>
          </Link>

          <Link
            href="/blog/5min-study"
            className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <h3 className="font-bold text-lg mb-2">
              ⏰ 毎日5分学習の効果
            </h3>
            <p className="text-gray-600 text-sm">
              短時間でも毎日続けることが、なぜ学習習慣づくりに
              効果的なのかを紹介します。
            </p>
          </Link>

        </div>

      </section>

      {/* 新着記事 */}
      <section className="max-w-6xl mx-auto px-6 mb-14">

        <h2 className="text-3xl font-bold mb-6">
          🆕 新着記事
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <Link
            href="/blog/school-checklist"
            className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <div className="text-sm text-orange-600 font-bold mb-2">
              NEW
            </div>

            <h3 className="text-xl font-bold mb-2">
              🎒 小学校入学準備チェックリスト
            </h3>

            <p className="text-gray-600 text-sm">
              学用品だけでなく、生活リズムや「話を聞く力」など、
              入学前に本当に大切な準備を3つの観点で整理しました。
            </p>

          </Link>

          <Link
            href="/blog/sansu-weak-6year"
            className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <div className="text-sm text-orange-600 font-bold mb-2">
              NEW
            </div>

            <h3 className="text-xl font-bold mb-2">
              🔢 6歳で算数が苦手でも大丈夫！
            </h3>

            <p className="text-gray-600 text-sm">
              計算の速さより大切な「数の感覚」の育て方と、
              間違いへの向き合い方を紹介します。
            </p>

          </Link>

          <Link
            href="/blog/hiragana-worry-5year"
            className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <h3 className="text-xl font-bold mb-2">
              🔤 5歳でひらがなが書けない・読めないときの関わり方
            </h3>

            <p className="text-gray-600 text-sm">
              周りと比べて焦ってしまう保護者の方へ。
              無理強いせず興味を引き出すステップを紹介します。
            </p>

          </Link>

          <Link
            href="/blog/concentration-4year"
            className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <h3 className="text-xl font-bold mb-2">
              🎯 4歳なのに集中できない…
            </h3>

            <p className="text-gray-600 text-sm">
              4歳の集中力の目安と、1日5分からの
              スモールスタートのコツを紹介します。
            </p>

          </Link>

        </div>

        <div className="text-center mt-8">

          <Link
            href="/articles"
            className="inline-block bg-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 transition wt-btn-pop"
          >
            記事一覧を見る →
          </Link>

        </div>

      </section>

      {/* 人気のドリルカテゴリ */}
      <section className="max-w-4xl mx-auto px-6 mb-14">

        <h2 className="text-3xl font-bold mb-6">
          📚 人気のドリルカテゴリ
        </h2>

        <p className="text-gray-600 mb-6">
          算数・論理・パターン認識・ひらがな・仲間分けなど、
          学びたい内容から選んで、対象の年齢をタップしてください。
        </p>

        <div className="space-y-3">
          {[
            { emoji: "🔢", title: "算数ドリル", desc: "数を数える・たし算/ひきざんの基礎を学ぼう", key: "sansu", ages: [4, 5, 6] },
            { emoji: "🧠", title: "論理問題", desc: "きまりを見つけて考える力を育てよう", key: "ronri", ages: [4, 5, 6] },
            { emoji: "🔍", title: "すいり問題", desc: "「なぜ？」を考える、地頭を鍛える推理問題", key: "suiri", ages: [4, 5, 6] },
            { emoji: "🚩", title: "こっき問題", desc: "世界の国旗を観察して、模様の特徴を見つける問題", key: "kokki", ages: [4, 5, 6] },
            { emoji: "🔷", title: "パターン問題", desc: "規則性を見つける力を育てよう", key: "pattern", ages: [4, 5, 6] },
            { emoji: "🔤", title: "ひらがな", desc: "文字への興味・読み書きの力を育てよう", key: "hiragana", ages: [4, 5, 6] },
            { emoji: "📦", title: "仲間分け問題", desc: "分類する力を育てよう", key: "nakamawake", ages: [4, 5, 6] },
            { emoji: "⚖️", title: "くらべっこ問題", desc: "大小・多い少ないを比べよう", key: "kurabekko", ages: [4, 5, 6] },
            { emoji: "🔀", title: "なかまはずれ問題", desc: "ちがうものを見つけよう", key: "nakamahazure", ages: [4, 5, 6] },
            { emoji: "📖", title: "もじの読み解き問題", desc: "文章を読んで答えよう", key: "moji", ages: [5, 6] },
            { emoji: "🕐", title: "とけいの問題", desc: "時計の読み方を学ぼう", key: "tokei", ages: [6] },
            { emoji: "🧩", title: "なぞなぞ問題", desc: "ヒントから答えを考えよう", key: "nazonazo", ages: [4, 5, 6] },
            { emoji: "💰", title: "おかね問題", desc: "硬貨を数えたり、おつりの計算に挑戦しよう", key: "okane", ages: [4, 5, 6] },
            { emoji: "🧊", title: "つみき問題", desc: "つみきの数をかぞえよう", key: "tsumiki", ages: [4, 5, 6] },
            { emoji: "✏️", title: "おなじかたち問題", desc: "点をむすんで図形をかきうつそう", key: "onajikatachi", ages: [4, 5, 6] },
            { emoji: "🔄", title: "くるくるパズル", desc: "図形をまわすと どうなるかな？", key: "kaiten", ages: [4, 5, 6] },
            { emoji: "🪞", title: "かがみうつし", desc: "かがみに うつしたように かきうつそう", key: "sentaisho", ages: [4, 5, 6] },
            { emoji: "🔭", title: "どこからみる？", desc: "上から・横から見たら どんな形？", key: "mikata", ages: [4, 5, 6] },
            { emoji: "🛍️", title: "おつりの けいさん", desc: "10円玉の かずで おつりを けいさん", key: "otsuri", ages: [5, 6] },
            { emoji: "💴", title: "おかねの けいさん", desc: "コインの ごうけいと ねだんの たしざん", key: "okane-keisan", ages: [5, 6] },
            { emoji: "🔻", title: "くりさがりひきざん", desc: "10から ひいて けいさん（うすい ほじょつき）", key: "kurisagari", ages: [5, 6] },
            { emoji: "🔟", title: "くりあがりたしざん", desc: "10を つくって けいさん（うすい ほじょつき）", key: "kuriagari", ages: [5, 6] },
            { emoji: "🧮", title: "ますけいさん", desc: "たし算を タイマーで はかろう（点数つき）", key: "masu", ages: [4, 5, 6] },
            { emoji: "💬", title: "ぴったりことば", desc: "絵を見て ぴったりのことばを なぞり書き", key: "keiyoushi", ages: [4, 5, 6] },
          ].map((c) => (

            <div
              key={c.key}
              className="flex flex-wrap items-center gap-4 bg-white rounded-2xl shadow p-4"
            >
              <div className="wt-icon-badge bg-gradient-to-br from-yellow-100 to-orange-100 w-12 h-12 text-2xl shrink-0">{c.emoji}</div>

              <div className="flex-1 min-w-[180px]">
                <h3 className="font-bold text-lg">{c.title}</h3>
                <p className="text-gray-600 text-sm">{c.desc}</p>
              </div>

              <div className="flex gap-2 shrink-0">
                {[4, 5, 6].map((age) => (
                  c.ages.includes(age) ? (
                    <Link
                      key={age}
                      href={`/${age}/${c.key}`}
                      className="px-3 py-1.5 rounded-full bg-orange-50 text-orange-700 font-bold text-sm hover:bg-orange-100 transition"
                    >
                      {age}歳
                    </Link>
                  ) : (
                    <span
                      key={age}
                      className="px-3 py-1.5 rounded-full bg-gray-50 text-gray-300 font-bold text-sm"
                    >
                      {age}歳
                    </span>
                  )
                ))}
              </div>

            </div>

          ))}
        </div>

      </section>      

      {/* 人気記事 */}
      <section className="max-w-6xl mx-auto px-6 mb-14">

        <h2 className="text-3xl font-bold mb-2">
          ⭐ 人気記事
        </h2>

        <p className="text-gray-600 mb-6">
          多くの保護者に読まれている記事です
        </p>

        <div className="grid md:grid-cols-2 gap-4">

          <Link
            href="/blog/study-habit"
            className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <h3 className="font-bold text-lg mb-2">
              🌱 家庭学習を続けるコツ
            </h3>
            <p className="text-gray-600 text-sm">
              「気づけば続かなくなっている」を防ぐための、
              無理のない習慣づくりのポイントを紹介します。
            </p>
          </Link>

          <Link
            href="/blog/drill-vs-print"
            className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <h3 className="font-bold text-lg mb-2">
              📝 市販ドリル vs 無料プリント どっちがいい？
            </h3>
            <p className="text-gray-600 text-sm">
              それぞれのメリットを比較しながら、
              目的に応じた上手な使い分け方を解説します。
            </p>
          </Link>

          <Link
            href="/blog/busy-parent-5min"
            className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <h3 className="font-bold text-lg mb-2">
              ⏰ 忙しいママ・パパ向け 1日5分ルーティン
            </h3>
            <p className="text-gray-600 text-sm">
              「毎日は難しい」という方へ。
              生活の中に無理なく組み込むコツを紹介します。
            </p>
          </Link>

          <Link
            href="/blog/outing-learning-games"
            className="bg-white rounded-2xl shadow p-5 hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <h3 className="font-bold text-lg mb-2">
              🛒 お出かけ先で自然に学べる声かけ＆ゲーム
            </h3>
            <p className="text-gray-600 text-sm">
              スーパーや公園が学びの場に変わる、
              手軽にできる声かけのアイデアを紹介します。
            </p>
          </Link>

        </div>

      </section>

      {/* わくたんとは？ */}
      <section className="max-w-4xl mx-auto px-6 mb-14">

        <div className="bg-white rounded-3xl shadow p-8">

          <h2 className="text-3xl font-bold mb-4">
            🌈 わくたんとは？
          </h2>

          <p className="leading-8">
            わくたん（わくわくたんけんたい）は、
            4歳から6歳向けの無料知育ドリルサイトです。
          </p>

          <p className="leading-8 mt-4">
            きっかけは、実際に市販の幼児向けドリルを使ってみた中で感じた、
            いくつかの不便さでした。
          </p>

          <ul className="mt-3 space-y-2">
            <li className="leading-7">・1冊が終わるたびに、また新しいものを買いに行く必要がある</li>
            <li className="leading-7">・似たパターンの問題が続くと、途中で飽きてしまう</li>
            <li className="leading-7">・きょうだいで使い回そうとしても、書き込み式だと難しい</li>
          </ul>

          <p className="leading-8 mt-4">
            こうした経験から、「今日はこれをやればいい」と迷わず取り組める、
            毎日少しずつ印刷して使える無料のドリルを作ろうと思い立ちました。
          </p>

          <p className="leading-8 mt-4">
            問題は、年齢ごとの発達段階に合わせて作成しています。
            4歳は数や身の回りのものへの好奇心、5歳はきまりを理解して考える力、
            6歳は小学校入学を意識した学習習慣というように、
            年齢に応じて難易度や出題の狙いを変えています。
            また、同じ形式の問題でもくだもの・どうぶつ・のりものなど
            複数の題材を用意し、できるだけ多くの表現パターンで出題するようにしています。
          </p>

          <p className="leading-8 mt-4">
            算数・論理・パターン認識・ひらがな・なかまわけといった問題を通して、
            正解・不正解だけでなく「なぜそうなるか」を親子で一緒に考えられることを大切にしています。
            数の感覚、論理的思考、学習習慣など、
            小学校の学びにつながる土台の力を、遊び感覚で育てていくことを目指しています。
          </p>

          <p className="leading-8 mt-4">
            すべて無料で利用でき、ご家庭で印刷して学習プリントとしても活用いただけます。
            毎日少しずつ、無理のないペースで取り組んでいただければと思います。
          </p>

          <p className="leading-8 mt-4">
            運営は個人で行っており、特定の研究機関や専門家による監修は受けていません。
            日々の問題作成や記事の執筆を通じて感じたことをもとに、
            少しずつ内容を見直し・追加しながら運営しています。
            誤りやわかりにくい点に気づかれた場合は、お問い合わせよりご連絡いただけますと幸いです。
          </p>

        </div>

      </section>

      {/* 保護者の方へ */}
      <section className="max-w-4xl mx-auto px-6 mb-14">

        <div className="bg-white rounded-3xl shadow p-8 border-t-4 border-blue-300">

          <h2 className="text-3xl font-bold mb-4">
            👨‍👩‍👧 保護者の方へ
          </h2>

          <p className="leading-8">
            幼児期は「たくさん勉強すること」よりも、
            「考えることを楽しむ習慣」を育てることが大切だと考えています。
          </p>

          <p className="leading-8 mt-4">
            わくたんでは、各ジャンル30問のドリルと、複数ジャンルから10問を試せる「今日のドリル」を通して、
            数の感覚・論理的思考・集中力などを少しずつ身につけられるよう構成しています。
          </p>

          <p className="leading-8 mt-4">
            ご家庭で印刷して一緒に取り組んだり、
            お子さまの興味やペースに合わせて、
            無理のない範囲でご活用いただければうれしいです。
          </p>

          <p className="leading-8 mt-4">
            実際に問題を作っていて感じるのは、年齢によってつまずきやすいポイントが
            はっきり違うということです。
            4歳は数を最後まで数えきる前に集中が切れやすく、
            5歳はきまりに気づくまでに時間がかかることが多く、
            6歳はひきざんのように「減る」感覚をつかむところで差が出やすい、
            という傾向を感じています。
            こうした年齢ごとの違いも意識しながら、問題の難易度を調整しています。
          </p>

          <p className="leading-8 mt-4">
            問題の難易度を考えるうえで参考にしている考え方の一つに、
            教育心理学における「発達の最近接領域」というものがあります。
            「一人では少し難しいが、ヒントや手助けがあればできること」に取り組むときに、
            もっとも学びが深まるという考え方です。
            わくたんの問題も、簡単すぎず難しすぎない「ちょっと頑張ればできる」レベルを
            意識して段階を作るようにしています。
          </p>

          <p className="leading-8 mt-4">
            また、教育心理学の研究では、
            結果そのものより努力や工夫の過程を認められた子どもの方が、
            難しい課題にも粘り強く取り組む傾向が示されているといわれています。
            わくたんの「かいせつ」機能も、正解・不正解を伝えるだけでなく、
            「なぜそうなるか」を一緒に確認できる材料として使っていただけたらと思っています。
          </p>

          <p className="leading-8 mt-4">
            もちろん、こうした考え方はあくまで一般的な理論であり、
            すべてのお子さんに同じように当てはまるとは限りません。
            大切なのは、理論よりも目の前のお子さんの反応を見ながら、
            合うペースを一緒に見つけていくことだと考えています。
          </p>

        </div>

      </section>

      {/* 身につく力 */}
      <section className="max-w-4xl mx-auto px-6 mb-14">

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl shadow p-8">

          <h2 className="text-3xl font-bold mb-6">
            🚀 わくたんで身につく力
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-white rounded-2xl p-5">
              <h3 className="font-bold text-xl mb-2">
                🔢 数の感覚
              </h3>

              <p>
                数を数える・比べる・順番を考える力を育てます。
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5">
              <h3 className="font-bold text-xl mb-2">
                🧠 論理的思考
              </h3>

              <p>
                仲間分けや論理問題を通して考える力を育てます。
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5">
              <h3 className="font-bold text-xl mb-2">
                🔷 パターン認識
              </h3>

              <p>
                規則性を見つける力を遊びながら伸ばします。
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5">
              <h3 className="font-bold text-xl mb-2">
                ✏️ 学習習慣
              </h3>

              <p>
                毎日少しずつ続けることで学習習慣が身につきます。
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-6 pb-20">

        <div className="bg-white rounded-3xl shadow p-8">

          <h2 className="text-3xl font-bold mb-6">
            ❓ よくある質問
          </h2>

          <div className="space-y-4">

            <div>
              <h3 className="bg-gray-50 rounded-xl p-4">
                Q. わくたんは無料ですか？
              </h3>

              <p className="text-gray-700 mt-2">
                はい。すべて無料でご利用いただけます。
              </p>
            </div>

            <div>
              <h3 className="bg-gray-50 rounded-xl p-4">
                Q. 印刷できますか？
              </h3>

              <p className="text-gray-700 mt-2">
                ご家庭で印刷して学習プリントとしてご利用いただけます。
              </p>
            </div>

            <div>
              <h3 className="bg-gray-50 rounded-xl p-4">
                Q. 対象年齢は何歳ですか？
              </h3>

              <p className="text-gray-700 mt-2">
                主に4歳・5歳・6歳のお子さま向けです。
              </p>
            </div>

            <div>
              <h3 className="bg-gray-50 rounded-xl p-4">
                Q. 毎日取り組む必要がありますか？
              </h3>

              <p className="text-gray-700 mt-2">
                毎日でなくても大丈夫です。短時間でも継続することを大切にしています。
              </p>
            </div>

            <div>
              <h3 className="bg-gray-50 rounded-xl p-4">
                Q. 小学校入学準備にも使えますか？
              </h3>

              <p className="text-gray-700 mt-2">
                はい。考える力や学習習慣づくりに役立つ内容になっています。
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* 広告（A8.net） */}
      <section className="px-4 pb-14">
        <div className="mx-auto max-w-md text-center">
          <p className="text-xs text-gray-400 mb-2">広告</p>
          <a
            href="https://px.a8.net/svt/ejp?a8mat=4BGWQB+FUYTRU+2P76+6WUC1"
            rel="nofollow sponsored"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              width={300}
              height={250}
              alt=""
              src="https://www20.a8.net/svt/bgt?aid=261129395959&wid=006&eno=01&mid=s00000012597001161000&mc=1"
              className="mx-auto"
            />
          </a>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            width={1}
            height={1}
            src="https://www17.a8.net/0.gif?a8mat=4BGWQB+FUYTRU+2P76+6WUC1"
            alt=""
          />
        </div>
      </section>

    </main>
  );
}


