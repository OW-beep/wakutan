import type { Metadata } from "next";
import PageClient from "./PageClient";
import Breadcrumb from "../components/Breadcrumb";
import AgeInfoSection from "../components/AgeInfoSection";
import GenreNav from "../components/GenreNav";

export const metadata: Metadata = {
  title: "6歳向け無料知育プリント・ドリル｜毎日10問",
  description:
    "6歳向け無料知育ドリル。算数・論理・ひらがな・仲間分けなど毎日10問を、答えつきで印刷できます。小学校入学準備に役立つ家庭学習のポイントも解説。",
  alternates: {
    canonical: "/6",
  },
};

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-50 to-indigo-50">

      <div className="max-w-5xl mx-auto px-6 pt-8 print-hide">

        <Breadcrumb
          items={[
            {
              name: "6歳ドリル",
              href: "/6",
            },
          ]}
        />

      </div>

      <PageClient />

      <GenreNav
        accentText="text-indigo-700"
        accentBorder="border-indigo-200"
        accentBg="bg-indigo-50"
        items={[
          { href: "/6/sansu", emoji: "🔢", label: "さんすう" },
          { href: "/6/ronri", emoji: "🧠", label: "ろんり" },
          { href: "/6/suiri", emoji: "🔍", label: "すいり" },
          { href: "/6/kokki", emoji: "🚩", label: "こっき" },
          { href: "/6/pattern", emoji: "🔷", label: "パターン" },
          { href: "/6/hiragana", emoji: "🔤", label: "ひらがな" },
          { href: "/6/nakamawake", emoji: "📦", label: "なかまわけ" },
          { href: "/6/kurabekko", emoji: "⚖️", label: "くらべっこ" },
          { href: "/6/nakamahazure", emoji: "🔀", label: "なかまはずれ" },
          { href: "/6/moji", emoji: "📖", label: "もじのよみとき" },
          { href: "/6/tokei", emoji: "🕐", label: "とけい" },
          { href: "/6/nazonazo", emoji: "🧩", label: "なぞなぞ" },
          { href: "/6/okane", emoji: "💰", label: "おかね" },
          { href: "/6/tsumiki", emoji: "🧊", label: "つみき" },
          { href: "/6/onajikatachi", emoji: "✏️", label: "おなじかたち" },
          { href: "/6/kaiten", emoji: "🔄", label: "くるくるパズル" },
          { href: "/6/sentaisho", emoji: "🪞", label: "かがみうつし" },
          { href: "/6/mikata", emoji: "🔭", label: "どこからみる？" },
          { href: "/6/keiyoushi", emoji: "💬", label: "ぴったりことば" },
          { href: "/6/masu", emoji: "🧮", label: "ますけいさん" },
          { href: "/6/kuriagari", emoji: "🔟", label: "くりあがりたしざん" },
          { href: "/6/kurisagari", emoji: "🔻", label: "くりさがりひきざん" },
          { href: "/6/okane-keisan", emoji: "💴", label: "おかねの けいさん" },
          { href: "/6/otsuri", emoji: "🛍️", label: "おつりの けいさん" },
          { href: "/ohanashi", emoji: "🎧", label: "おはなしクイズ" },
        ]}
      />

      <AgeInfoSection
        age="6"
        colorText="text-indigo-700"
        colorBorder="border-indigo-200"
        colorBg="bg-indigo-50"
        intro="6歳は、小学校入学を目前に控え、「自分で考える」「話を聞く」「最後までやりきる」といった学習の土台が仕上がっていく時期です。算数や論理の問題を通じて、入学後の学習にスムーズにつながる力を育てます。"
        traits={[
          "2桁の数やたし算・ひき算の基礎に興味を持ち始める",
          "ひらがなの読み書きがほぼできるようになる子が多い",
          "ルールを理解し、順序立てて考えられるようになる",
          "集中できる時間が伸び、10〜15分程度机に向かえる子も増える",
        ]}
        skills={[
          {
            title: "🔢 計算力の基礎",
            desc: "たし算・ひきざんに触れることで、小学校の算数にスムーズにつながる力を育てます。",
          },
          {
            title: "🧠 論理的思考",
            desc: "規則性や順序を考える問題を通じて、筋道立てて考える力を伸ばします。",
          },
          {
            title: "🔤 読み書きの力",
            desc: "文字や言葉の問題を通じて、読む・書くことへの自信を育てます。",
          },
          {
            title: "✏️ やりきる力",
            desc: "最後まで問題に取り組む経験が、学校での学習姿勢につながります。",
          },
        ]}
        tips={[
          "「勉強」ではなく「毎日のチャレンジ」として楽しく取り組みましょう",
          "間違えても責めず、一緒に考え直す時間を大切にしましょう",
          "小学校入学前は生活リズムづくりも合わせて意識しましょう",
          "できたことを具体的に褒めて、自信につなげてあげましょう",
          "他のお子さんと比べず、その子のペースを大切にしましょう",
        ]}
        howToUse={[
          "「今日のドリル」に表示される10問に取り組みます",
          "算数・論理・パターン・ことば・仲間分けをバランスよく出題しています",
          "「こたえを見る」ボタンで答え合わせができます",
          "🖨印刷するボタンから、紙のプリントとしても使えます",
        ]}
        faqs={[
          {
            q: "小学校入学前に何を準備すればいいですか？",
            a: "文字や数の基礎に加えて、話を聞く力・自分で考えて取り組む姿勢が大切です。詳しくは関連記事の「小学校入学前に身につけたい力」をご覧ください。",
          },
          {
            q: "ひきざんはまだ習っていませんが大丈夫ですか？",
            a: "はい。わくたんの問題は基礎的な内容から始まるので、初めて触れるお子さんでも取り組みやすい構成にしています。",
          },
          {
            q: "1日にどれくらいの時間が目安ですか？",
            a: "10〜15分程度を目安にしていますが、集中力に合わせて短時間から始めても問題ありません。",
          },
          {
            q: "小学校の勉強についていけるか心配です",
            a: "毎日少しずつ「考える経験」を積み重ねることが、入学後の学習への自信につながります。焦らず取り組んでいきましょう。",
          },
          {
            q: "5歳向けドリルとの違いは何ですか？",
            a: "数の範囲やひきざんの要素が加わるなど、より小学校の学習を意識した内容になっています。5歳向けが物足りなくなったら6歳向けへの移行がおすすめです。",
          },
          {
            q: "印刷して繰り返し使うことはできますか？",
            a: "はい。ドリルは日替わりで内容が変わるため、印刷して何度でも新しい問題に取り組めます。",
          },
        ]}
        relatedArticles={[
          { href: "/blog/how-6year-learn", emoji: "🎓", title: "6歳（年長）の勉強・学び方のコツ" },
          { href: "/blog/sansu-weak-6year", emoji: "🔢", title: "6歳で算数が苦手でも大丈夫！" },
          { href: "/blog/school-checklist", emoji: "🎒", title: "小学校の入学準備チェックリスト" },
          { href: "/blog/study-habit", emoji: "🌱", title: "家庭学習が続かない原因と対策" },
          { href: "/blog/print-learning", emoji: "📚", title: "プリント学習のメリット" },
        ]}
      />

    </main>
  );
}