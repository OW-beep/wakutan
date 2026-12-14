import Link from "next/link";
import RelatedArticles from "@/app/components/RelatedArticles";
import ArticleSchema from "@/app/components/ArticleSchema";
import ArticleByline from "@/app/components/ArticleByline";
import ArticleToc from "@/app/components/ArticleToc";
import ArticleSummary from "@/app/components/ArticleSummary";
import ArticleNextSteps from "@/app/components/ArticleNextSteps";
import FavoriteButton from "@/app/components/FavoriteButton";
import AdUnit from "@/app/components/AdUnit";
import { IN_ARTICLE_AD_SLOT } from "@/app/data/adSlots";

export const metadata = {
  title: "5歳・年長でひらがなが書けない理由と練習の進め方",
  description:
    "読めるのに書けないのはなぜ？5歳・年長でひらがなが書けない理由（運筆の力・形の記憶・書き順）と、なぞり書きからまね書きへ進める家庭での練習法、嫌がるときの止めどきを紹介します。",
  alternates: {
    canonical: "/blog/hiragana-kakenai-5year",
  },
};

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 to-white p-6">
      <ArticleSchema
        title="5歳・年長でひらがなが書けない理由と練習の進め方｜わくたん"
        description="読めるのに書けないのはなぜ？5歳・年長でひらがなが書けない理由（運筆の力・形の記憶・書き順）と、なぞり書きからまね書きへ進める家庭での練習法、嫌がるときの止めどきを紹介します。"
        slug="hiragana-kakenai-5year"
        datePublished="2026-12-07"
        dateModified="2026-12-07"
      />

      <article className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-8 rounded-3xl shadow-md mb-8">
          <div className="text-5xl mb-3">✏️</div>

          <h1 className="text-4xl font-extrabold text-orange-700 mb-3">
            5歳・年長でひらがなが書けない理由と練習の進め方
          </h1>

          <p className="text-lg text-gray-700">
            「読めるのに書けない」には理由があります。焦らず進めるための順番を整理します
          </p>
        </div>

        <ArticleByline dateModified="2026-12-07" />

        <ArticleSummary
          worry="ひらがなは読めるのに、書こうとすると書けません。5歳・年長でこのままで大丈夫でしょうか。"
          answer="「読む」と「書く」は別の力で、書く方が後から育つことが多いものです。運筆の力・形の記憶・書き順の3つがそろっていないと、読めても書けません。なぞり書きからまね書きへ、短時間で無理なく進める方法を紹介します。"
          steps={[
            "「読めるのに書けない」理由を3つに分けて知る",
            "なぞり書き→まね書きの順で進める",
            "1回は短時間で切り上げ、嫌がる日はやめる",
            "運筆の土台づくりも並行する",
          ]}
        />

        <ArticleToc
          items={[
            { id: "section-1", text: "「読めるのに書けない」は珍しくない" },
            { id: "section-2", text: "書けない理由① 運筆の力がまだ育ち途中" },
            { id: "section-3", text: "書けない理由② 形の記憶がまだあいまい" },
            { id: "section-4", text: "書けない理由③ 書き順と「書き始め」が分からない" },
            { id: "section-5", text: "家庭での進め方：なぞり書き→まね書き" },
            { id: "section-6", text: "短時間で切り上げる／嫌がる場合の止めどき" },
            { id: "section-7", text: "よくある質問" },
          ]}
        />

        <p className="text-lg leading-8 mb-6">
          絵本の文字は読めるのに、いざ書こうとすると手が止まってしまう——5歳・年長のお子さんにはよくある姿です。「読む」と「書く」は別の力で、一般的には「読む」が先に育ち、「書く」はその後からついてきます。この記事では、読めるのに書けない理由を3つに分けて整理し、家庭での進め方を紹介します。
        </p>

        <p className="text-lg leading-8 mb-6">
          なお、「読めない」こと自体が気になる場合は、
          <Link href="/blog/hiragana-worry-5year" className="text-orange-600 font-bold hover:underline">5歳でひらがなが読めない・書けないときの目安と関わり方</Link>
          で、読みと書きを分けて考える目安をまとめています。この記事は「書く」に絞った内容です。
        </p>

        <h2 id="section-1" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          「読めるのに書けない」は珍しくない
        </h2>

        <p className="leading-8 mb-4">
          読むときは、文字の形を見て「あ、これは『あ』だ」と思い出せれば十分です。一方で書くときは、形を思い出すことに加えて、その形を手で再現する力、書き始める場所や書き順の知識まで必要になります。必要な力が増える分、書けるようになるのは読みより後になることが多いのです。
        </p>

        <p className="leading-8 mb-4">
          つまり「読めるのに書けない」は、つまずきというより、発達の順番として自然な途中経過であることが多いと考えられます。理由を分けて見ると、家庭で何をすればいいかも見えてきます。
        </p>

        <h2 id="section-2" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          書けない理由① 運筆の力がまだ育ち途中
        </h2>

        <p className="leading-8 mb-4">
          ひらがなは、直線だけでなく、曲線・交差・はらい・はねなど、細かい線のコントロールが必要な文字が多い形です。頭では形が分かっていても、思い通りに鉛筆を動かす力（運筆）が育ち途中だと、線がよれたり、途中で止まってしまったりして「書けない」ように見えます。
        </p>

        <p className="leading-8 mb-4">
          この場合は、文字の練習を増やすより先に、線をなぞる・迷路をたどる・点をつなぐといった運筆の土台づくりが近道になります。詳しくは
          <Link href="/blog/unpitsu-practice" className="text-orange-600 font-bold hover:underline">運筆練習が文字上達の近道になる理由</Link>
          で紹介しています。
        </p>

        <h2 id="section-3" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          書けない理由② 形の記憶がまだあいまい
        </h2>

        <p className="leading-8 mb-4">
          読むときは「だいたいの形」で判別できても、書くときは細部まで思い出す必要があります。「あ」の結びの位置、「ぬ」と「め」の違いなど、見分けるときには意識しない部分で手が止まるのは、この形の記憶がまだ固まっていないサインです。
        </p>

        <p className="leading-8 mb-4">
          形の記憶は、見て覚えるだけでなく、なぞって書く経験で定着しやすくなります。また、左右が反対になる鏡文字もこの時期によく見られるもので、
          <Link href="/blog/hiragana-kagami-moji" className="text-orange-600 font-bold hover:underline">ひらがなの鏡文字（さかさ文字）はいつまで？</Link>
          で見守り方をまとめています。
        </p>

        <h2 id="section-4" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          書けない理由③ 書き順と「書き始め」が分からない
        </h2>

        <p className="leading-8 mb-4">
          形を思い出せても、「どこから書き始めて、どう進めばいいか」が分からず、手が止まることもあります。書き順は文字の形を覚える手がかりにもなるため、お手本のあるなぞり書きで「書き始め→進み方」を体で覚えるのが効果的です。
        </p>

        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-xl my-6">
          <p className="font-bold mb-2">💡 ポイント</p>
          <p>
            書き順を間違えたら、その場で強く直すより、お手本を指でなぞって「こっちからだね」と一緒に確認する程度で十分です。正しさより、書き始めるハードルを下げることを優先しましょう。
          </p>
        </div>

        <h2 id="section-5" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          家庭での進め方：なぞり書き→まね書き
        </h2>

        <p className="leading-8 mb-4">
          おすすめの順番は、次の3ステップです。飛ばさず、前のステップに慣れてから次へ進みます。
        </p>

        <div className="grid sm:grid-cols-3 gap-4 my-6">
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
            <p className="font-bold mb-2">STEP1 ✏️ なぞり書き</p>
            <p className="leading-7">
              薄く書かれた文字や点線をなぞります。形と書き順を、体で覚える段階です。まずは自分の名前の文字から始めるのがおすすめです。
            </p>
          </div>
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
            <p className="font-bold mb-2">STEP2 👀 まね書き</p>
            <p className="leading-7">
              お手本を隣に置いて、見ながら書きます。なぞる線がない分、形の記憶が育っているかを確認できます。
            </p>
          </div>
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
            <p className="font-bold mb-2">STEP3 📝 お手本なし</p>
            <p className="leading-7">
              お手本を見ずに書いてみます。手紙やカードなど「書く目的」がある場面で取り入れると、意欲が続きやすくなります。
            </p>
          </div>
        </div>

        <p className="leading-8 mb-4">
          なぞり書きと、自分で書く経験のバランスについては
          <Link href="/blog/tracing-vs-handwriting" className="text-orange-600 font-bold hover:underline">なぞり書きだけで大丈夫？手で書く経験と文字学習の研究から考える</Link>
          でも紹介しています。なぞり書きは「形を覚えるための足場」として使い、慣れてきたらまね書きに少しずつ移っていくイメージです。
        </p>

        <p className="leading-8 mb-4">
          わくたんでは、年齢別にひらがなの問題を用意しています。書く練習の合間に読む側の確認をしたり、印刷して机で取り組んだりと、その日の様子に合わせて使えます。
        </p>

        <h2 id="section-6" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          短時間で切り上げる／嫌がる場合の止めどき
        </h2>

        <p className="leading-8 mb-4">
          書く練習は、1回5分程度、文字にして数文字で十分です。「あと少し」を求めて長引かせるより、「書けたところで終わる」方が、次の日の意欲につながります。
        </p>

        <ul className="list-disc ml-6 space-y-2 mb-6 leading-7">
          <li>嫌がる日は、無理に続けず、その日は終わりにする</li>
          <li>間違いは全部直さず、気になった1か所だけ一緒に確認する</li>
          <li>「昨日より書けたところ」を具体的に伝える</li>
          <li>書く練習と、読む・遊ぶ時間を分けて、文字自体が嫌いにならないようにする</li>
        </ul>

        <p className="leading-8 mb-4">
          書くことへの苦手意識が強くならないうちは、量より「できた感覚」を優先してください。様子が長く気になる場合は、園の先生など身近な大人に相談してみるのも一つの方法です。
        </p>

        <h2 id="section-7" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          よくある質問
        </h2>

        <div className="space-y-4 mb-6">
          <div>
            <p className="font-bold">Q. 5歳でひらがなが書けないのは遅いですか？</p>
            <p className="leading-7 text-gray-700">A. 書けるようになる時期には個人差が大きく、5歳の時点で書けないこと自体は珍しくありません。ひらがなの読み書きは小学校入学後も授業で丁寧に学びます。年齢よりも、「少しずつ書ける文字が増えているか」を見ていくのがおすすめです。</p>
          </div>
          <div>
            <p className="font-bold">Q. 読めるのに書けないのはなぜですか？</p>
            <p className="leading-7 text-gray-700">A. 読む力と書く力は別々に育つためです。書くには、運筆の力・形の記憶・書き順の知識がそろう必要があります。この記事で紹介した3つの理由のうち、どこで手が止まっているかを見ると、家庭での関わり方が決めやすくなります。</p>
          </div>
          <div>
            <p className="font-bold">Q. なぞり書きばかりで大丈夫ですか？</p>
            <p className="leading-7 text-gray-700">A. なぞり書きは形と書き順を覚える足場として有効ですが、慣れてきたらお手本を見て書く「まね書き」に少しずつ移っていきましょう。詳しくは<Link href="/blog/tracing-vs-handwriting" className="text-orange-600 font-bold hover:underline">なぞり書きと手で書く経験の記事</Link>でも紹介しています。</p>
          </div>
          <div>
            <p className="font-bold">Q. 練習を嫌がります。どうすればいいですか？</p>
            <p className="leading-7 text-gray-700">A. 嫌がる日に無理をすると、文字そのものが嫌いになりかねません。その日は切り上げて、自分の名前や好きな言葉など、書く目的のある場面から再開してみてください。運筆遊び（迷路・点つなぎなど）で手を動かす経験を増やすのも方法の一つです。</p>
          </div>
        </div>

        <div className="bg-green-50 p-6 rounded-2xl border mt-10">
          <h3 className="font-bold text-xl mb-3">💭 振り返ってみると</h3>

          <ul className="list-disc ml-6 space-y-2">
            <li>「読めるのに書けない」は、発達の順番として自然な途中経過のことが多い</li>
            <li>理由は運筆の力・形の記憶・書き順の3つに分けると考えやすい</li>
            <li>進め方は、なぞり書き→まね書き→お手本なしの順が無理がない</li>
            <li>1回は短時間で切り上げ、嫌がる日はやめることも大切な関わり方</li>
          </ul>
        </div>

        <div className="text-xs text-gray-400 mt-4 text-right">
          公開日：2026年12月7日　/　最終更新日：2026年12月7日
        </div>

        <ArticleNextSteps
          drills={[
            { href: "/5/hiragana", label: "5歳向けひらがなを見る", desc: "読みの確認と、書く練習のきっかけに。" },
            { href: "/print", label: "印刷して使う", desc: "今日のドリルを印刷して、鉛筆でなぞる・書く練習に。" },
            { href: "/4/hiragana", label: "4歳向けひらがな", desc: "もっとやさしい問題に戻りたいときに。" },
          ]}
          articles={[
            { slug: "hiragana-worry-5year", desc: "「読めない・書けない」を分けて考える目安と関わり方。" },
            { slug: "unpitsu-practice", desc: "運筆練習が文字上達の近道になる理由。" },
            { slug: "tracing-vs-handwriting", desc: "なぞり書きと手で書く経験の関係を研究から考える。" },
            { slug: "hiragana-kagami-moji", desc: "鏡文字（さかさ文字）の見守り方と直し方のコツ。" },
          ]}
        />

        <AdUnit slot={IN_ARTICLE_AD_SLOT} className="my-8" />
        <FavoriteButton href="/blog/hiragana-kakenai-5year" title="5歳・年長でひらがなが書けない理由と練習の進め方" />
        <RelatedArticles currentSlug="hiragana-kakenai-5year" />
      </article>
    </main>
  );
}
