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
  title: "くりさがりのひきざんの教え方｜10のまとまりで考える手順と、嫌がる子への声かけ",
  description:
    "14−8のような、くりさがりのあるひき算でつまずく子は多いものです。10のまとまりで考える手順（10から引いて残りと合わせる方法）を、おはじきやブロックなどの具体物を使いながら、嫌がる子への声かけとあわせて紹介します。",
  alternates: {
    canonical: "/blog/kurisagari-hikizan",
  },
};

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 to-white p-6">
      <ArticleSchema
        title="くりさがりのひきざんの教え方｜10のまとまりで考える手順と、嫌がる子への声かけ｜わくたん"
        description="14−8のような、くりさがりのあるひき算でつまずく子は多いものです。10のまとまりで考える手順（10から引いて残りと合わせる方法）を、おはじきやブロックなどの具体物を使いながら、嫌がる子への声かけとあわせて紹介します。"
        slug="kurisagari-hikizan"
        datePublished="2026-12-09"
        dateModified="2026-12-09"
      />

      <article className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-8 rounded-3xl shadow-md mb-8">
          <div className="text-5xl mb-3">➖</div>

          <h1 className="text-4xl font-extrabold text-orange-700 mb-3">
            くりさがりのひきざんの教え方｜10のまとまりで考える手順
          </h1>

          <p className="text-lg text-gray-700">
            14−8で手が止まるのは、やり方を知らないだけかもしれません。「10のまとまり」で考える手順を整理します
          </p>
        </div>

        <ArticleByline dateModified="2026-12-09" />

        <ArticleSummary
          worry="14−8のような計算になると、指で1つずつ数えたり、嫌がって手が止まったりします。くりさがりのひき算は、どう教えればいいのでしょうか。"
          answer="くりさがりは「10のまとまり」を使うのが近道です。14を「10と4」に分けて、10から8を引いた残り2と、残しておいた4を合わせると6になる、という手順を、具体物で見せながら進めます。もう一つのやり方（引く数を分ける方法）も紹介するので、お子さんに合う方で大丈夫です。"
          steps={[
            "くりさがりでつまずく理由を知る",
            "「10から引く」方法の手順を具体物で確認する",
            "「引く数を分ける」方法も知って、合う方を選ぶ",
            "嫌がる子への声かけと、練習の進め方を確認する",
          ]}
        />

        <ArticleToc
          items={[
            { id: "section-1", text: "くりさがりでつまずく理由" },
            { id: "section-2", text: "方法①「10から引く」：14−8の手順" },
            { id: "section-3", text: "方法②「引く数を分ける」：もう一つのやり方" },
            { id: "section-4", text: "具体物（おはじき・ブロック）で見せるコツ" },
            { id: "section-5", text: "嫌がる子への声かけと練習の進め方" },
            { id: "section-6", text: "よくある質問" },
          ]}
        />

        <p className="text-lg leading-8 mb-6">
          10までのひき算はスラスラできていたのに、14−8や13−7のような問題になると急に手が止まる——年長から小学1年生にかけて、よく見られるつまずきです。くりさがりのあるひき算は、数え方ではなく「考え方の手順」を知っているかどうかで差が出ます。この記事では、10のまとまりで考える2つの方法と、家庭での教え方を紹介します。
        </p>

        <h2 id="section-1" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          くりさがりでつまずく理由
        </h2>

        <p className="leading-8 mb-4">
          14−8を「14から1つずつ数えて引く」方法で解こうとすると、8回も数えることになり、途中で数え間違いが起きやすくなります。また、14の一の位「4」から8は引けないため、「引けない」という感覚で手が止まってしまう子もいます。
        </p>

        <p className="leading-8 mb-4">
          ここで必要になるのが、「10のまとまりで考える」という発想です。14は「10と4」。10からは8を引くことができます。この考え方が入ると、くりさがりは一気に楽になります。前提として「10はいくつといくつ」という数の分解（10＝2と8、10＝3と7など）が身についていると進めやすいので、不安な場合はそこから確認してみてください。
        </p>

        <h2 id="section-2" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          方法①「10から引く」：14−8の手順
        </h2>

        <p className="leading-8 mb-4">
          まずおすすめしたいのが、引かれる数を「10と残り」に分ける方法です。
        </p>

        <div className="grid sm:grid-cols-3 gap-4 my-6">
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
            <p className="font-bold mb-2">STEP1 🔟 14を分ける</p>
            <p className="leading-7">
              14を「10」と「4」に分けます。4はひとまず横に置いておきます。
            </p>
          </div>
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
            <p className="font-bold mb-2">STEP2 ➖ 10から引く</p>
            <p className="leading-7">
              10−8＝2。「10から引く」計算は、10の分解が分かっていればすぐにできます。
            </p>
          </div>
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
            <p className="font-bold mb-2">STEP3 ➕ 残りと合わせる</p>
            <p className="leading-7">
              置いておいた4と合わせます。2＋4＝6。答えは6です。
            </p>
          </div>
        </div>

        <p className="leading-8 mb-4">
          ポイントは、「4を置いておく」ことを忘れないよう、最初は声に出して手順を確認することです。「14は、10と4。10から8を引くと2。2と4で6」という言い方を一緒に唱えながら進めると、手順が定着しやすくなります。
        </p>

        <h2 id="section-3" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          方法②「引く数を分ける」：もう一つのやり方
        </h2>

        <p className="leading-8 mb-4">
          もう一つ、引く数を分ける方法もあります。14−8なら、8を「4と4」に分けます。まず14−4＝10、次に10−4＝6、という手順です。「ちょうど10になる」ところを経由するので、分かりやすいと感じる子もいます。
        </p>

        <p className="leading-8 mb-4">
          どちらの方法が正しい、ということはありません。学校の授業で扱う方法に合わせるのが基本ですが、家庭では「お子さんが納得しやすい方」で構いません。2つとも試してみて、本人が「こっちが分かりやすい」と言う方を軸に練習すると、定着が早くなります。
        </p>

        <h2 id="section-4" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          具体物（おはじき・ブロック）で見せるコツ
        </h2>

        <p className="leading-8 mb-4">
          頭の中だけで手順を追うのが難しい時期は、おはじきやブロックなどの具体物を使うと、「10のまとまり」が目で見て分かります。
        </p>

        <ul className="list-disc ml-6 space-y-2 leading-8 mb-6">
          <li>
            <span className="font-bold">10個を一列（または枠の中）にそろえる</span>
            ——「10のまとまり」を最初から作っておくと、分ける手間が減ります
          </li>
          <li>
            <span className="font-bold">残りの4個は少し離して置く</span>
            ——「置いておいた4」が視覚的に残るので、最後に合わせる手順を忘れにくくなります
          </li>
          <li>
            <span className="font-bold">引くときは実際に取り除く</span>
            ——10個から8個を取り除くと「2個残った」が一目で分かります
          </li>
          <li>
            <span className="font-bold">慣れてきたら、具体物は「困ったときだけ」使う</span>
            ——手放すタイミングを急がず、本人が自信を持てるようになってからで大丈夫です
          </li>
        </ul>

        <p className="leading-8 mb-4">
          わくたんでは、くりさがりの問題を年齢別に用意しています。具体物で手順が分かってきたら、
          <Link href="/6/kurisagari" className="text-orange-600 font-bold hover:underline">6歳向けくりさがりドリル</Link>
          や
          <Link href="/5/kurisagari" className="text-orange-600 font-bold hover:underline">5歳向けくりさがりドリル</Link>
          で、少しずつ問題に慣れていくことができます。
        </p>

        <h2 id="section-5" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          嫌がる子への声かけと練習の進め方
        </h2>

        <p className="leading-8 mb-4">
          「14−8のような引き算が嫌がる」という場合は、計算そのものより「分からないまま進められる」ことが嫌になっていることが多いものです。次のような関わり方がおすすめです。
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
            ——答えだけを言い直させるのではなく、「10から引くところまでは合っていたね」と途中を認めます
          </li>
        </ul>

        <p className="leading-8 mb-4">
          なお、くりさがりの対になる、くりあがりのたし算（8＋5など）も、同じ「10のまとまり」で考えることができます。あわせて
          <Link href="/blog/kuriagari-tashizan" className="text-orange-600 font-bold hover:underline">くりあがりのたしざんの教え方</Link>
          もご覧ください。算数全体への苦手意識が気になる場合は、
          <Link href="/blog/sansu-weak-6year" className="text-orange-600 font-bold hover:underline">6歳で算数が苦手でも大丈夫！小学校でつまずかない土台の作り方</Link>
          もあわせてご覧ください。
        </p>

        <h2 id="section-6" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          よくある質問
        </h2>

        <div className="space-y-4 mb-6">
          <div>
            <p className="font-bold">Q. くりさがりのひき算はいつから教えればいいですか？</p>
            <p className="leading-7 text-gray-700">A. 小学1年生の算数で本格的に学ぶ内容です。年長さんで、10までのたし算・ひき算と「10はいくつといくつ」が安定してきたら、無理のない範囲で触れてみる程度で十分です。入学前に完璧にする必要はありません。</p>
          </div>
          <div>
            <p className="font-bold">Q. 「10から引く」方法と「引く数を分ける」方法、どちらがいいですか？</p>
            <p className="leading-7 text-gray-700">A. どちらでも正しく計算できます。学校の授業の進め方に合わせるのが基本ですが、家庭ではお子さんが納得しやすい方を選んで大丈夫です。両方試して、本人が分かりやすいと言う方法を軸にしましょう。</p>
          </div>
          <div>
            <p className="font-bold">Q. 指で数えて計算するのはやめさせるべきですか？</p>
            <p className="leading-7 text-gray-700">A. 無理にやめさせる必要はありません。指や具体物は、手順を体で覚えるための足場です。10のまとまりで考える手順が定着してくると、自然と使わなくなっていきます。</p>
          </div>
          <div>
            <p className="font-bold">Q. くりさがりを嫌がります。どうすればいいですか？</p>
            <p className="leading-7 text-gray-700">A. 量を減らし、具体物で「仕組みが見える」状態から始めてみてください。1回3〜5問、解けた問題で終えるのがコツです。それでも強い拒否がある場合は、10までの計算や数の分解に戻って、自信を取り戻してから再開しても遅くありません。</p>
          </div>
        </div>

        <div className="bg-green-50 p-6 rounded-2xl border mt-10">
          <h3 className="font-bold text-xl mb-3">💭 振り返ってみると</h3>

          <ul className="list-disc ml-6 space-y-2">
            <li>くりさがりは、数える力ではなく「10のまとまりで考える手順」を知っているかがポイント</li>
            <li>方法①は「10から引いて、残りと合わせる」、方法②は「引く数を分けて、ちょうど10を経由する」</li>
            <li>おはじきやブロックで手順を見せると、仕組みが目で見て分かる</li>
            <li>嫌がる場合は、量を減らして「できた」で終える関わり方が大切</li>
          </ul>
        </div>

        <div className="text-xs text-gray-400 mt-4 text-right">
          公開日：2026年12月9日　/　最終更新日：2026年12月9日
        </div>

        <ArticleNextSteps
          drills={[
            { href: "/6/kurisagari", label: "6歳向けくりさがりを見る", desc: "手順が分かってきたら、問題で練習。" },
            { href: "/5/kurisagari", label: "5歳向けくりさがりを見る", desc: "やさしい問題から始めたいときに。" },
            { href: "/print", label: "印刷して使う", desc: "具体物と並べて、机で取り組めます。" },
          ]}
          articles={[
            { slug: "kuriagari-tashizan", desc: "対になる、くりあがりのたしざんの教え方。" },
            { slug: "tashizan-itsukara", desc: "たし算はいつから？年長〜入学前の目安と遊び方。" },
            { slug: "sansu-weak-6year", desc: "算数が苦手でも大丈夫な、土台の作り方。" },
            { slug: "5year-number-weak", desc: "5歳で数が苦手なとき、家庭でできること。" },
          ]}
        />

        <AdUnit slot={IN_ARTICLE_AD_SLOT} className="my-8" />
        <FavoriteButton href="/blog/kurisagari-hikizan" title="くりさがりのひきざんの教え方｜10のまとまりで考える手順と、嫌がる子への声かけ" />
        <RelatedArticles currentSlug="kurisagari-hikizan" />
      </article>
    </main>
  );
}
