import type { Metadata } from "next";
import PageClient from "./PageClient";
import Breadcrumb from "../components/Breadcrumb";
import AgeInfoSection from "../components/AgeInfoSection";
import GenreNav from "../components/GenreNav";

export const metadata: Metadata = {
  title: "5歳向け無料知育プリント・ドリル｜毎日10問",
  description:
    "5歳向け無料知育ドリル。算数・論理・パターン・ひらがな・仲間分けなど毎日10問を、答えつきで印刷できます。5歳の家庭学習のポイントも解説。",
  alternates: {
    canonical: "/5",
  },
};

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-50 to-blue-50">

      <div className="max-w-5xl mx-auto px-6 pt-8 print-hide">

        <Breadcrumb
          items={[
            {
              name: "5歳ドリル",
              href: "/5",
            },
          ]}
        />

      </div>

      <PageClient />

      <GenreNav
        accentText="text-blue-700"
        accentBorder="border-blue-200"
        accentBg="bg-blue-50"
        items={[
          { href: "/5/sansu", emoji: "🔢", label: "さんすう" },
          { href: "/5/ronri", emoji: "🧠", label: "ろんり" },
          { href: "/5/suiri", emoji: "🔍", label: "すいり" },
          { href: "/5/kokki", emoji: "🚩", label: "こっき" },
          { href: "/5/pattern", emoji: "🔷", label: "パターン" },
          { href: "/5/hiragana", emoji: "🔤", label: "ひらがな" },
          { href: "/5/nakamawake", emoji: "📦", label: "なかまわけ" },
          { href: "/5/kurabekko", emoji: "⚖️", label: "くらべっこ" },
          { href: "/5/nakamahazure", emoji: "🔀", label: "なかまはずれ" },
          { href: "/5/moji", emoji: "📖", label: "もじのよみとき" },
          { href: "/5/nazonazo", emoji: "🧩", label: "なぞなぞ" },
          { href: "/5/okane", emoji: "💰", label: "おかね" },
          { href: "/5/tsumiki", emoji: "🧊", label: "つみき" },
          { href: "/5/onajikatachi", emoji: "✏️", label: "おなじかたち" },
          { href: "/5/kaiten", emoji: "🔄", label: "くるくるパズル" },
          { href: "/5/sentaisho", emoji: "🪞", label: "かがみうつし" },
          { href: "/5/mikata", emoji: "🔭", label: "どこからみる？" },
          { href: "/5/keiyoushi", emoji: "💬", label: "ぴったりことば" },
          { href: "/5/masu", emoji: "🧮", label: "ますけいさん" },
          { href: "/5/kuriagari", emoji: "🔟", label: "くりあがりたしざん" },
          { href: "/5/kurisagari", emoji: "🔻", label: "くりさがりひきざん" },
          { href: "/5/okane-keisan", emoji: "💴", label: "おかねの けいさん" },
          { href: "/5/otsuri", emoji: "🛍️", label: "おつりの けいさん" },
          { href: "/ohanashi", emoji: "🎧", label: "おはなしクイズ" },
        ]}
      />

      <AgeInfoSection
        age="5"
        colorText="text-blue-700"
        colorBorder="border-blue-200"
        colorBg="bg-blue-50"
        intro="5歳は、数や文字の理解が一気に進み、「考える力」がぐんぐん伸びる時期です。ルールを理解して遊んだり、簡単な計算にチャレンジしたりと、小学校の学習につながる土台づくりに最適なタイミングです。"
        traits={[
          "1〜20くらいまでの数を理解できるようになる子が増える",
          "ひらがなを読める・書ける文字が増えてくる",
          "きまり（ルール）を理解して次を予測できるようになる",
          "集中できる時間が少しずつ伸び、10〜15分程度取り組める子も"
        ]}
        skills={[
          {
            title: "🔢 計算の基礎",
            desc: "たし算の考え方に触れることで、数を操作する感覚を育てます。",
          },
          {
            title: "🧠 論理的思考",
            desc: "順序や規則性を考える問題を通じて、筋道を立てて考える力を育てます。",
          },
          {
            title: "🔷 パターン認識",
            desc: "繰り返しの規則を見つける経験が、算数的な思考の土台になります。",
          },
          {
            title: "📦 分類する力",
            desc: "仲間分けの問題を通して、物事を整理して考える力を育てます。",
          },
        ]}
        tips={[
          "1回10分程度を目安に、集中が切れる前に切り上げましょう",
          "「なぜそう考えたの？」と理由を聞いてあげると思考力が伸びます",
          "できた問題は具体的に「ここが良かったね」と褒めましょう",
          "小学校入学を意識しすぎず、楽しく取り組むことを優先しましょう",
          "きょうだいや友達と一緒に取り組むのもおすすめです",
        ]}
        howToUse={[
          "「今日のドリル」に表示される10問に取り組みます",
          "算数・論理・パターン・ことば・仲間分けをバランスよく出題しています",
          "「こたえを見る」ボタンで答え合わせができます",
          "🖨印刷するボタンから、紙のプリントとしても使えます",
        ]}
        faqs={[
          {
            q: "5歳になったら何を意識すればいいですか？",
            a: "数の理解や論理的に考える経験を増やすことを意識しましょう。無理に先取りするより、考えるプロセスを楽しむことが大切です。",
          },
          {
            q: "計算問題が難しそうで不安です",
            a: "わくたんの5歳向け問題は、たし算の基礎的な考え方から始まります。指を使って数えながらでも問題ありません。",
          },
          {
            q: "小学校入学に向けて何をすればいいですか？",
            a: "文字や数だけでなく、話を聞く力・自分で考える力を育てることが大切です。関連記事の「小学校入学前に身につけたい力」もご参考ください。",
          },
          {
            q: "1日にどれくらい取り組めばいいですか？",
            a: "10問すべてでなくても構いません。集中力に合わせて、3〜5問から始めるのもおすすめです。",
          },
          {
            q: "4歳向けドリルと何が違いますか？",
            a: "数の範囲が広がり（1〜20程度）、規則性やルール理解を必要とする問題が増えています。4歳向けが物足りなくなってきたら5歳向けへの移行がおすすめです。",
          },
          {
            q: "印刷して繰り返し使うことはできますか？",
            a: "はい。ドリルは日替わりで内容が変わるため、印刷して何度でも新しい問題に取り組めます。",
          },
        ]}
        relatedArticles={[
          { href: "/blog/how-5year-learn", emoji: "🚀", title: "5歳の学び方" },
          { href: "/blog/hiragana-worry-5year", emoji: "🔤", title: "5歳でひらがなが読めない・書けないときの目安と関わり方" },
          { href: "/blog/school-preparation", emoji: "🎒", title: "小学校入学前に身につけたい力" },
          { href: "/blog/study-habit", emoji: "🌱", title: "家庭学習が続かない原因と対策" },
          { href: "/blog/5min-study", emoji: "⏰", title: "毎日5分学習の効果" },
        ]}
      />

    </main>
  );
}