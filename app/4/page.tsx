import type { Metadata } from "next";
import PageClient from "./PageClient";
import Breadcrumb from "../components/Breadcrumb";
import AgeInfoSection from "../components/AgeInfoSection";
import GenreNav from "../components/GenreNav";

export const metadata: Metadata = {
  title: "4歳向け無料知育プリント・ドリル｜毎日10問",
  description:
    "4歳向け無料知育ドリル。算数・論理・パターン・ひらがな・仲間分けなど毎日10問を、答えつきで印刷できます。4歳の家庭学習のポイントも解説。",
  alternates: {
    canonical: "/4",
  },
};

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 to-orange-50">
      <div className="max-w-5xl mx-auto px-6 pt-8">
        <Breadcrumb
          items={[
            {
              name: "4歳ドリル",
              href: "/4",
            },
          ]}
        />
      </div>

      <PageClient />

      <GenreNav
        accentText="text-orange-700"
        accentBorder="border-orange-200"
        accentBg="bg-orange-50"
        items={[
          { href: "/4/sansu", emoji: "🔢", label: "さんすう" },
          { href: "/4/ronri", emoji: "🧠", label: "ろんり" },
          { href: "/4/suiri", emoji: "🔍", label: "すいり" },
          { href: "/4/kokki", emoji: "🚩", label: "こっき" },
          { href: "/4/pattern", emoji: "🔷", label: "パターン" },
          { href: "/4/hiragana", emoji: "🔤", label: "ひらがな" },
          { href: "/4/nakamawake", emoji: "📦", label: "なかまわけ" },
          { href: "/4/kurabekko", emoji: "⚖️", label: "くらべっこ" },
          { href: "/4/nakamahazure", emoji: "🔀", label: "なかまはずれ" },
          { href: "/4/nazonazo", emoji: "🧩", label: "なぞなぞ" },
          { href: "/4/okane", emoji: "💰", label: "おかね" },
          { href: "/4/tsumiki", emoji: "🧊", label: "つみき" },
          { href: "/4/onajikatachi", emoji: "✏️", label: "おなじかたち" },
          { href: "/4/kaiten", emoji: "🔄", label: "くるくるパズル" },
          { href: "/4/sentaisho", emoji: "🪞", label: "かがみうつし" },
          { href: "/4/mikata", emoji: "🔭", label: "どこからみる？" },
          { href: "/4/keiyoushi", emoji: "💬", label: "ぴったりことば" },
          { href: "/4/masu", emoji: "🧮", label: "ますけいさん" },
          { href: "/ohanashi", emoji: "🎧", label: "おはなしクイズ" },
        ]}
      />

      <AgeInfoSection
        age="4"
        colorText="text-orange-700"
        colorBorder="border-orange-200"
        colorBg="bg-orange-50"
        intro="4歳は、数や文字、身の回りのものへの興味が一気に広がる時期です。まだ集中できる時間は短いですが、「なぜ？」「どうして？」という好奇心が育ち、考えることそのものを楽しめるようになってきます。"
        traits={[
          "数を1〜10くらいまで数えられるようになる子が増えてくる",
          "ひらがなや形への興味が芽生え始める",
          "「仲間はずれ」や「同じ・ちがう」がわかるようになる",
          "集中できる時間は5〜10分程度が目安",
        ]}
        skills={[
          {
            title: "🔢 数の感覚",
            desc: "ものを数える・比べる経験を通して、数の大小や増減の感覚を育てます。",
          },
          {
            title: "🧠 考える力",
            desc: "並び方のきまりや仲間分けを考えることで、論理的に考える土台を作ります。",
          },
          {
            title: "🔤 文字への興味",
            desc: "ひらがなに触れることで、読むこと・書くことへの興味のきっかけを作ります。",
          },
          {
            title: "✏️ 学習習慣の芽",
            desc: "短時間でも机に向かう経験の積み重ねが、将来の学習習慣につながります。",
          },
        ]}
        tips={[
          "1回5〜10分を目安に、無理なく続けることを優先しましょう",
          "正解・不正解よりも「考えたこと」自体をほめてあげましょう",
          "できなかった問題は、答えを教える前にヒントを出してあげましょう",
          "毎日でなくても大丈夫。週に3〜4回でも十分効果があります",
          "終わったら「できたね」の一言を忘れずに伝えましょう",
        ]}
        howToUse={[
          "「今日のドリル」に表示される10問に取り組みます",
          "わからない問題は保護者の方が一緒に読んであげましょう",
          "「こたえを見る」ボタンで答え合わせができます",
          "🖨印刷するボタンから、紙のプリントとしても使えます",
        ]}
        faqs={[
          {
            q: "4歳児にドリルは早すぎませんか？",
            a: "遊びの延長として取り組める内容にしているので、早すぎることはありません。無理に正解を求めず、考える経験を楽しんでもらうことを大切にしています。",
          },
          {
            q: "毎日やらないといけませんか？",
            a: "毎日でなくても問題ありません。短時間でも継続することの方が、学習習慣づくりには効果的です。",
          },
          {
            q: "問題が難しくて子どもが嫌がります",
            a: "無理に最後までやらせず、できるところまでで一度終わりにしましょう。まずは1〜2問から始めるのもおすすめです。",
          },
          {
            q: "印刷して使うこともできますか？",
            a: "はい。各ドリルページの「🖨印刷する」ボタンから、ご家庭のプリンターで印刷してお使いいただけます。",
          },
          {
            q: "答えはどこで確認できますか？",
            a: "「こたえを見る」ボタンを押すと、その場で答えを確認できます。印刷時には答えは表示されません。",
          },
          {
            q: "5歳向けドリルとの違いは何ですか？",
            a: "4歳向けは数の範囲を10までにするなど、より基礎的で取り組みやすい内容にしています。5歳になったら「5歳向けドリル」に進むのがおすすめです。",
          },
        ]}
        relatedArticles={[
          { href: "/blog/how-4year-learn", emoji: "🧸", title: "4歳の勉強はどこまで？教え方のコツ" },
          { href: "/blog/4year-drill-refusal", emoji: "🙅", title: "4歳児がドリルを嫌がるときの対処法" },
          { href: "/blog/concentration-4year", emoji: "🎯", title: "4歳なのに集中できない…" },
          { href: "/blog/when-start-hiragana", emoji: "🔤", title: "ひらがなは何歳から？" },
          { href: "/blog/when-start-numbers", emoji: "🔢", title: "数字は何歳から覚える？" },
          { href: "/blog/why-drill", emoji: "🧠", title: "なぜドリル学習が効果的？" },
        ]}
      />
    </main>
  );
}