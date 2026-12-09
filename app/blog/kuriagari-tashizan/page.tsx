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
  title: "くりあがりのたしざんの教え方｜10のまとまりで考える手順と、つまずく子への声かけ",
  description:
    "8＋5のような、くりあがりのあるたし算で指で数えてしまう子は多いものです。10のまとまりで考える手順（小さい数を分けて10を作る方法）を、おはじきやブロックなどの具体物を使いながら、つまずく子への声かけとあわせて紹介します。",
  alternates: {
    canonical: "/blog/kuriagari-tashizan",
  },
};

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 to-white p-6">
      <ArticleSchema
        title="くりあがりのたしざんの教え方｜10のまとまりで考える手順と、つまずく子への声かけ｜わくたん"
        description="8＋5のような、くりあがりのあるたし算で指で数えてしまう子は多いものです。10のまとまりで考える手順（小さい数を分けて10を作る方法）を、おはじきやブロックなどの具体物を使いながら、つまずく子への声かけとあわせて紹介します。"
        slug="kuriagari-tashizan"
        datePublished="2026-12-07"
        dateModified="2026-12-07"
      />

      <article className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-8 rounded-3xl shadow-md mb-8">
          <div className="text-5xl mb-3">➕</div>

          <h1 className="text-4xl font-extrabold text-orange-700 mb-3">
            くりあがりのたしざんの教え方｜10のまとまりで考える手順
          </h1>

          <p className="text-lg text-gray-700">
            8＋5で指が止まるのは、やり方を知らないだけかもしれません。「10のまとまり」を作る手順を整理します
          </p>
        </div>

        <ArticleByline dateModified="2026-12-07" />

        <ArticleSummary
          worry="8＋5のような計算になると、指で1つずつ数えたり、時間がかかったりします。くりあがりのたし算は、どう教えればいいのでしょうか。"
          answer="くりあがりは「10を作る」のが近道です。8＋5なら、5を「2と3」に分けて、8＋2＝10、残りの3を足して13、という手順を、具体物で見せながら進めます。対になる、くりさがりのひき算も同じ「10のまとまり」の考え方で解けます。"
          steps={[
            "くりあがりでつまずく理由を知る",
            "「10を作る」方法の手順を具体物で確認する",
            "どちらの数を分けるか、迷ったときの進め方を知る",
            "つまずく子への声かけと、練習の進め方を確認する",
          ]}
        />

        <ArticleToc
          items={[
            { id: "section-1", text: "くりあがりでつまずく理由" },
            { id: "section-2", text: "方法①「小さい数を分けて10を作る」：8＋5の手順" },
            { id: "section-3", text: "方法②「大きい数から考える」：どちらの数を分けるか" },
            { id: "section-4", text: "具体物（おはじき・ブロック）で見せるコツ" },
            { id: "section-5", text: "つまずく子への声かけと練習の進め方" },
            { id: "section-6", text: "よくある質問" },
          ]}
        />

        <p className="text-lg leading-8 mb-6">
          10までのたし算はスラスラできていたのに、8＋5や9＋4のような問題になると指で数え始める——年長から小学1年生にかけて、よく見られるつまずきです。くりあがりのあるたし算は、数える力ではなく「考え方の手順」を知っているかどうかで差が出ます。この記事では、10のまとまりで考える方法と、家庭での教え方を紹介します。
        </p>

        <h2 id="section-1" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          くりあがりでつまずく理由
        </h2>

        <p className="leading-8 mb-4">
          8＋5を「8から1つずつ数えて足す」方法で解こうとすると、数え間違いが起きやすいだけでなく、答えが2けたになる問題では「どこまで数えたか」が分からなくなりがちです。また、「答えが10を超える」ということ自体に戸惑って、手が止まってしまう子もいます。
        </p>

        <p className="leading-8 mb-4">
          ここで必要になるのが、「10のまとまりで考える」という発想です。8は「あと2で10」。足す数の5を分ければ、まず10を作ることができます。この考え方が入ると、くりあがりは一気に楽になります。前提として「10はいくつといくつ」という数の分解（10＝8と2、10＝7と3など）と、「5はいくつといくつ」という小さい数の分解が身についていると進めやすいので、不安な場合はそこから確認してみてください。
        </p>

        <h2 id="section-2" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          方法①「小さい数を分けて10を作る」：8＋5の手順
        </h2>

        <p className="leading-8 mb-4">
          まずおすすめしたいのが、足す数を分けて「10を作る」方法です。ノートにさくらんぼのような図を書いて進めることから、「さくらんぼ計算」と呼ばれることもあります。
        </p>

        <div className="grid sm:grid-cols-3 gap-4 my-6">
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
            <p className="font-bold mb-2">STEP1 🍒 5を分ける</p>
            <p className="leading-7">
              8を10にするには「あと2」。そこで5を「2」と「3」に分けます。
            </p>
          </div>
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
            <p className="font-bold mb-2">STEP2 🔟 10を作る</p>
            <p className="leading-7">
              8＋2＝10。まず、きりのいい10を作ってしまいます。
            </p>
          </div>
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
            <p className="font-bold mb-2">STEP3 ➕ 残りを足す</p>
            <p className="leading-7">
              残しておいた3を足します。10＋3＝13。答えは13です。
            </p>
          </div>
        </div>

        <p className="leading-8 mb-4">
          ポイントは、「3を置いておく」ことを忘れないよう、最初は声に出して手順を確認することです。「5は、2と3。8＋2で10。10と3で13」という言い方を一緒に唱えながら進めると、手順が定着しやすくなります。
        </p>

        <h2 id="section-3" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          方法②「大きい数から考える」：どちらの数を分けるか
        </h2>

        <p className="leading-8 mb-4">
          5＋8のような問題では、「どちらの数を分ければいいの？」と迷うことがあります。考え方は同じで、「大きい方の数を10に近づける」のが基本です。5＋8なら、大きい方の8を軸にして、5を「2と3」に分けます。8＋2＝10、10＋3＝13、と進めます。
        </p>

        <p className="leading-8 mb-4">
          つまり、分けるのは「小さい方の数」、10にするのは「大きい方の数」と決めておくと、迷いにくくなります。学校の授業で扱う方法に合わせるのが基本ですが、家庭では「お子さんが納得しやすい進め方」で構いません。手順が分かってくると、「10といくつ」の形で答えが見えるようになり、計算は速くなっていきます。
        </p>

        <h2 id="section-4" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          具体物（おはじき・ブロック）で見せるコツ
        </h2>

        <p className="leading-8 mb-4">
          頭の中だけで手順を追うのが難しい時期は、おはじきやブロックなどの具体物を使うと、「10のまとまり」が目で見て分かります。
        </p>

        <ul className="list-disc ml-6 space-y-2 leading-8 mb-6">
          <li>
            <span className="font-bold">10個入る枠（卵パックなど）を用意する</span>
            ——枠が埋まると「10になった」が一目で分かります
          </li>
          <li>
            <span className="font-bold">足す数は、枠の外に置いておく</span>
            ——「分けた残り」が視覚的に残るので、最後に足す手順を忘れにくくなります
          </li>
          <li>
            <span className="font-bold">移すときは実際に手で動かす</span>
            ——2個移して枠を埋めると、「8＋2＝10」が動きとして体感できます
          </li>
          <li>
            <span className="font-bold">慣れてきたら、具体物は「困ったときだけ」使う</span>
            ——手放すタイミングを急がず、本人が自信を持てるようになってからで大丈夫です
          </li>
        </ul>

        <p className="leading-8 mb-4">
          わくたんでは、くりあがりの問題を年齢別に用意しています。具体物で手順が分かってきたら、
          <Link href="/6/kuriagari" className="text-orange-600 font-bold hover:underline">6歳向けくりあがりドリル</Link>
          や
          <Link href="/5/kuriagari" className="text-orange-600 font-bold hover:underline">5歳向けくりあがりドリル</Link>
          で、少しずつ問題に慣れていくことができます。
        </p>

        <h2 id="section-5" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          つまずく子への声かけと練習の進め方
        </h2>

        <p className="leading-8 mb-4">
          「8＋5のような計算で嫌がる」という場合は、計算そのものより「分からないまま進められる」ことが嫌になっていることが多いものです。次のような関わり方がおすすめです。
        </p>

        <ul className="list-disc ml-6 space-y-2 leading-8 mb-6">
          <li>
            <span className="font-bold">答えを急がせない</span>
            ——「早く」は禁物。手順を声に出して考える時間を待ちます
          </li>
          <li>
            <span className="font-bold">指や具体物を使うことを禁止しない</span>
            ——道具は「ずる」ではなく、手順を覚えるための足場です
          </li>
          <li>
            <span className="font-bold">1回は短く、解けた問題で終える</span>
            ——3〜5問で十分です。「できた」で終わると次につながります
          </li>
          <li>
            <span className="font-bold">間違えたら、手順のどこで止まったかだけ確認する</span>
            ——答えだけを言い直させるのではなく、「10を作るところまでは合っていたね」と途中を認めます
          </li>
        </ul>

        <p className="leading-8 mb-4">
          なお、くりあがりの対になる、くりさがりのひき算（14−8など）も、同じ「10のまとまり」で考えることができます。たし算の手順が見えてきたら、
          <Link href="/blog/kurisagari-hikizan" className="text-orange-600 font-bold hover:underline">くりさがりのひきざんの教え方</Link>
          もあわせてご覧ください。算数全体への苦手意識が気になる場合は、
          <Link href="/blog/sansu-weak-6year" className="text-orange-600 font-bold hover:underline">6歳で算数が苦手でも大丈夫！小学校でつまずかない土台の作り方</Link>
          も参考になります。
        </p>

        <h2 id="section-6" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          よくある質問
        </h2>

        <div className="space-y-4 mb-6">
          <div>
            <p className="font-bold">Q. くりあがりのたし算はいつから教えればいいですか？</p>
            <p className="leading-7 text-gray-700">A. 小学1年生の算数で本格的に学ぶ内容です。年長さんで、10までのたし算と「10はいくつといくつ」が安定してきたら、無理のない範囲で触れてみる程度で十分です。入学前に完璧にする必要はありません。</p>
          </div>
          <div>
            <p className="font-bold">Q. 「さくらんぼ計算」は必ず使わないといけませんか？</p>
            <p className="leading-7 text-gray-700">A. さくらんぼ計算は、「数を分けて10を作る」手順を図で見えるようにしたものです。大切なのは図そのものではなく、「10を作る」という考え方です。お子さんが納得しやすい形で進めて大丈夫です。</p>
          </div>
          <div>
            <p className="font-bold">Q. 指で数えて計算するのはやめさせるべきですか？</p>
            <p className="leading-7 text-gray-700">A. 無理にやめさせる必要はありません。指や具体物は、手順を体で覚えるための足場です。10のまとまりで考える手順が定着してくると、自然と使わなくなっていきます。</p>
          </div>
          <div>
            <p className="font-bold">Q. くりあがりとくりさがり、どちらを先に教えればいいですか？</p>
            <p className="leading-7 text-gray-700">A. 学校の進め方では、くりあがりのたし算を先に学ぶことが多いです。どちらも土台は「10のまとまり」なので、たし算で手順が安定すると、ひき算にも入りやすくなります。</p>
          </div>
        </div>

        <div className="bg-green-50 p-6 rounded-2xl border mt-10">
          <h3 className="font-bold text-xl mb-3">💭 振り返ってみると</h3>

          <ul className="list-disc ml-6 space-y-2">
            <li>くりあがりは、数える力ではなく「10を作る手順」を知っているかがポイント</li>
            <li>手順は「小さい数を分ける→大きい数と合わせて10を作る→残りを足す」</li>
            <li>おはじきや10個の枠で手順を見せると、仕組みが目で見て分かる</li>
            <li>対になる、くりさがりのひき算も同じ「10のまとまり」の考え方で解ける</li>
          </ul>
        </div>

        <div className="text-xs text-gray-400 mt-4 text-right">
          公開日：2026年12月7日　/　最終更新日：2026年12月7日
        </div>

        <ArticleNextSteps
          drills={[
            { href: "/6/kuriagari", label: "6歳向けくりあがりを見る", desc: "手順が分かってきたら、問題で練習。" },
            { href: "/5/kuriagari", label: "5歳向けくりあがりを見る", desc: "やさしい問題から始めたいときに。" },
            { href: "/print", label: "印刷して使う", desc: "具体物と並べて、机で取り組めます。" },
          ]}
          articles={[
            { slug: "kurisagari-hikizan", desc: "対になる、くりさがりのひきざんの教え方。" },
            { slug: "tashizan-itsukara", desc: "たし算はいつから？年長〜入学前の目安と遊び方。" },
            { slug: "sansu-weak-6year", desc: "算数が苦手でも大丈夫な、土台の作り方。" },
          ]}
        />

        <AdUnit slot={IN_ARTICLE_AD_SLOT} className="my-8" />
        <FavoriteButton href="/blog/kuriagari-tashizan" title="くりあがりのたしざんの教え方｜10のまとまりで考える手順と、つまずく子への声かけ" />
        <RelatedArticles currentSlug="kuriagari-tashizan" />
      </article>
    </main>
  );
}
