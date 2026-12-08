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
  title: "お金の教え方｜硬貨の理解は何歳から？見分けから「10円2枚で20円」までの進め方",
  description:
    "硬貨の理解は何歳から？4〜6歳向けに、硬貨の見分け、金額の数字と量の一致、「10円が2枚で20円」のような同じ金額の組み合わせ、お買い物ごっこでの支払い体験まで、家庭で進めるステップを紹介します。",
  alternates: {
    canonical: "/blog/okane-oshie-kata",
  },
};

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 to-white p-6">
      <ArticleSchema
        title="お金の教え方｜硬貨の理解は何歳から？見分けから「10円2枚で20円」までの進め方｜わくたん"
        description="硬貨の理解は何歳から？4〜6歳向けに、硬貨の見分け、金額の数字と量の一致、「10円が2枚で20円」のような同じ金額の組み合わせ、お買い物ごっこでの支払い体験まで、家庭で進めるステップを紹介します。"
        slug="okane-oshie-kata"
        datePublished="2026-12-11"
        dateModified="2026-12-11"
      />

      <article className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-8 rounded-3xl shadow-md mb-8">
          <div className="text-5xl mb-3">🪙</div>

          <h1 className="text-4xl font-extrabold text-orange-700 mb-3">
            お金の教え方｜硬貨の見分けから「10円2枚で20円」まで
          </h1>

          <p className="text-lg text-gray-700">
            硬貨の理解は何歳から？見分ける→金額を合わせる→お買い物ごっこ、の順で進める方法を整理します
          </p>
        </div>

        <ArticleByline dateModified="2026-12-11" />

        <ArticleSummary
          worry="お金のことは、いつからどう教えればいいのでしょうか。硬貨の種類も金額の組み合わせも、子どもには難しそうで、始め方が分かりません。"
          answer="お金の理解は、ステップを分ければ4〜6歳から無理なく進められます。①硬貨を見分ける、②金額の数字と「いくら分」を結びつける、③10円2枚で20円のような「同じ金額の組み合わせ」を知る、④お買い物ごっこで支払う・おつりを受け取る体験をする、という順番がおすすめです。"
          steps={[
            "硬貨の理解の目安（何歳から何ができるか）を知る",
            "硬貨の見分けから金額の組み合わせへ、順番に進める",
            "お買い物ごっこで「払う・おつり」の体験につなげる",
          ]}
        />

        <ArticleToc
          items={[
            { id: "section-1", text: "硬貨の理解は何歳から？年齢別の目安" },
            { id: "section-2", text: "ステップ1：硬貨を見分ける" },
            { id: "section-3", text: "ステップ2：金額の数字と「いくら分」を結びつける" },
            { id: "section-4", text: "ステップ3：同じ金額の組み合わせ（10円2枚で20円）" },
            { id: "section-5", text: "ステップ4：お買い物ごっこで支払いとおつり" },
            { id: "section-6", text: "よくある質問" },
          ]}
        />

        <p className="text-lg leading-8 mb-6">
          「お金の教育」と聞くと身構えてしまいますが、幼児期に大切なのは、投資や貯金の話ではなく、まず硬貨そのものに親しむことです。硬貨を見分けて、金額の組み合わせが分かり、お買い物ごっこで「払う」体験ができれば、数の理解としても大きな一歩になります。この記事では、4〜6歳向けに家庭で進めるステップを紹介します。お金の教育全体の考え方は、
          <Link href="/blog/money-education-age" className="text-orange-600 font-bold hover:underline">子どものお金の教育は何歳から？</Link>
          もあわせてご覧ください。
        </p>

        <h2 id="section-1" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          硬貨の理解は何歳から？年齢別の目安
        </h2>

        <p className="leading-8 mb-4">
          個人差はありますが、おおよその目安は次の通りです。
        </p>

        <div className="overflow-x-auto my-6">
          <table className="w-full text-left border-collapse bg-white rounded-2xl overflow-hidden shadow-sm">
            <thead>
              <tr className="bg-orange-100">
                <th className="p-3 font-bold">年齢の目安</th>
                <th className="p-3 font-bold">できるようになること</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-3 font-bold">4歳ごろ</td>
                <td className="p-3">硬貨の種類を見分ける（色・大きさ・数字）。「これは10円」と名前が分かる</td>
              </tr>
              <tr className="border-t">
                <td className="p-3 font-bold">5歳ごろ</td>
                <td className="p-3">金額の大小が分かる。10円が2枚で20円など、簡単な組み合わせに気づく</td>
              </tr>
              <tr className="border-t">
                <td className="p-3 font-bold">6歳ごろ</td>
                <td className="p-3">100円までの組み合わせを考えられる。お買い物ごっこで支払い・簡単なおつりのやりとりができる</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="leading-8 mb-4">
          これはあくまで目安で、早い・遅いに良し悪しはありません。お子さんの様子に合わせて、できそうなステップから始めてください。
        </p>

        <h2 id="section-2" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          ステップ1：硬貨を見分ける
        </h2>

        <p className="leading-8 mb-4">
          最初は、硬貨を「見分ける」ことから始めます。1円・5円・10円・50円・100円・500円を並べて、色（銀色・金色・銅色）、大きさ、穴の有無、書かれた数字の違いを一緒に観察します。
        </p>

        <ul className="list-disc ml-6 space-y-2 leading-8 mb-6">
          <li>同じ硬貨を集める「仲間分け」ゲームにする</li>
          <li>「10円はどれ？」とクイズ形式で聞いてみる</li>
          <li>穴のある硬貨（5円・50円）は見つけやすく、最初の手がかりになります</li>
        </ul>

        <p className="leading-8 mb-4">
          本物の硬貨は誤飲の心配がある年齢では目を離さないようにし、心配な時期はおもちゃの硬貨から始めても大丈夫です。
        </p>

        <h2 id="section-3" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          ステップ2：金額の数字と「いくら分」を結びつける
        </h2>

        <p className="leading-8 mb-4">
          見分けられるようになったら、「10円玉1枚＝10円分」という、数字と量の結びつきを確認します。ここで大切なのは、「硬貨の枚数」と「金額」は別だということです。1円玉が10枚あっても、金額は10円。大きな硬貨が少なくても、金額は大きいことがあります。
        </p>

        <p className="leading-8 mb-4">
          「どっちが多いと思う？」と、1円玉5枚と10円玉1枚を並べて聞いてみると、枚数の多さと金額の大きさの違いに気づくきっかけになります。最初は間違えて当然なので、正解を急がず「比べてみようか」と一緒に数える関わり方がおすすめです。
        </p>

        <h2 id="section-4" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          ステップ3：同じ金額の組み合わせ（10円2枚で20円）
        </h2>

        <p className="leading-8 mb-4">
          次は、「同じ金額を、違う硬貨の組み合わせで作る」遊びです。お金の計算の土台になる、大切なステップです。
        </p>

        <div className="grid sm:grid-cols-3 gap-4 my-6">
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
            <p className="font-bold mb-2">🪙 20円を作る</p>
            <p className="leading-7">
              10円玉が2枚で20円。1円玉を10枚＋10円玉1枚でも20円になります。
            </p>
          </div>
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
            <p className="font-bold mb-2">🪙 50円を作る</p>
            <p className="leading-7">
              50円玉1枚と、10円玉5枚は同じ金額。「どっちでも払えるね」を体験できます。
            </p>
          </div>
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
            <p className="font-bold mb-2">🪙 100円を作る</p>
            <p className="leading-7">
              100円玉1枚、10円玉10枚、50円玉2枚など、組み合わせはたくさんあります。何通り見つけられるか、ゲームにしてみましょう。
            </p>
          </div>
        </div>

        <p className="leading-8 mb-4">
          わくたんでは、お金の問題を年齢別に用意しています。
          <Link href="/5/okane" className="text-orange-600 font-bold hover:underline">5歳向けおかねドリル</Link>
          や
          <Link href="/6/okane" className="text-orange-600 font-bold hover:underline">6歳向けおかねドリル</Link>
          で、硬貨の組み合わせを問題形式でも練習できます。
        </p>

        <h2 id="section-5" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          ステップ4：お買い物ごっこで支払いとおつり
        </h2>

        <p className="leading-8 mb-4">
          組み合わせが分かってきたら、お買い物ごっこで実際に「払う」役を体験させてあげましょう。値札をつけた品物を用意し、「30円のお菓子を買うには、どの硬貨を出せばいい？」というやりとりをするだけでも、金額の感覚が育ちます。
        </p>

        <p className="leading-8 mb-4">
          慣れてきたら、50円玉を出して20円のおつりが返ってくる、といった「おつり」のやりとりにも挑戦できます。おつりの計算はひき算の考え方そのものです。お買い物ごっこで育つ力については、
          <Link href="/blog/shopping-play-benefits" className="text-orange-600 font-bold hover:underline">買い物ごっこで育つ力</Link>
          でも紹介しています。ドリルでは
          <Link href="/6/otsuri" className="text-orange-600 font-bold hover:underline">6歳向けおつりドリル</Link>
          も用意しています。
        </p>

        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-xl my-6">
          <p className="font-bold mb-2">💡 ポイント</p>
          <p>
            実際のお店では、レジで子どもが自分のお小遣いから払う体験も良い経験になります。ただし混雑時は避け、少額・短時間で済む場面を選ぶと、親子ともに無理がありません。
          </p>
        </div>

        <h2 id="section-6" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          よくある質問
        </h2>

        <div className="space-y-4 mb-6">
          <div>
            <p className="font-bold">Q. 硬貨の理解は何歳から始めるのがいいですか？</p>
            <p className="leading-7 text-gray-700">A. 4歳ごろから、硬貨を見分ける遊び程度なら無理なく始められます。金額の組み合わせは5歳ごろ、おつりのやりとりは6歳ごろが目安です。あくまで目安なので、お子さんが興味を示したタイミングを優先してください。</p>
          </div>
          <div>
            <p className="font-bold">Q. おもちゃのお金でも大丈夫ですか？</p>
            <p className="leading-7 text-gray-700">A. 大丈夫です。見分けや組み合わせの練習は、おもちゃの硬貨でも十分にできます。本物に触れる機会（お買い物ごっこで本物そっくりに見せる、実際のお店で払う体験など）と組み合わせると、実感が伴いやすくなります。</p>
          </div>
          <div>
            <p className="font-bold">Q. 「10円2枚で20円」がなかなか分かりません。</p>
            <p className="leading-7 text-gray-700">A. 10円玉を2枚並べて「10と10で20」と数える経験を繰り返すのが近道です。10のまとまりの考え方は、たし算・ひき算の土台にもなります。焦らず、硬貨を並べる遊びの中で少しずつ慣れていきましょう。</p>
          </div>
          <div>
            <p className="font-bold">Q. おつりの計算はいつからできますか？</p>
            <p className="leading-7 text-gray-700">A. 「50円出して、30円のものを買ったらおつりは？」のような簡単な場面なら、6歳ごろからお買い物ごっこの中で体験できます。筆算としての計算は小学校で学ぶため、幼児期は「お金が戻ってくる」という体験と感覚づくりで十分です。</p>
          </div>
        </div>

        <div className="bg-green-50 p-6 rounded-2xl border mt-10">
          <h3 className="font-bold text-xl mb-3">💭 振り返ってみると</h3>

          <ul className="list-disc ml-6 space-y-2">
            <li>硬貨の理解は、4歳で見分け、5歳で金額の組み合わせ、6歳でおつりの体験が目安</li>
            <li>「枚数」と「金額」は別、という気づきが大切な一歩</li>
            <li>10円2枚で20円、など「同じ金額の組み合わせ」が計算の土台になる</li>
            <li>お買い物ごっこで「払う・おつりを受け取る」体験までつなげると定着しやすい</li>
          </ul>
        </div>

        <div className="text-xs text-gray-400 mt-4 text-right">
          公開日：2026年12月11日　/　最終更新日：2026年12月11日
        </div>

        <ArticleNextSteps
          drills={[
            { href: "/6/okane", label: "6歳向けおかねを見る", desc: "硬貨の組み合わせを問題で練習。" },
            { href: "/5/okane", label: "5歳向けおかねを見る", desc: "見分けと簡単な組み合わせから。" },
            { href: "/6/otsuri", label: "6歳向けおつりを見る", desc: "お買い物ごっこの次のステップに。" },
          ]}
          articles={[
            { slug: "money-education-age", desc: "子どものお金の教育は何歳から？全体の考え方。" },
            { slug: "shopping-play-benefits", desc: "買い物ごっこで育つ力。" },
            { slug: "allowance-timing", desc: "お小遣い、いつから始める？" },
          ]}
        />

        <AdUnit slot={IN_ARTICLE_AD_SLOT} className="my-8" />
        <FavoriteButton href="/blog/okane-oshie-kata" title="お金の教え方｜硬貨の理解は何歳から？見分けから「10円2枚で20円」までの進め方" />
        <RelatedArticles currentSlug="okane-oshie-kata" />
      </article>
    </main>
  );
}
