import RelatedArticles from "@/app/components/RelatedArticles";
import ArticleSchema from "@/app/components/ArticleSchema";
import ArticleByline from "@/app/components/ArticleByline";
import ArticleToc from "@/app/components/ArticleToc";
import ArticleSummary from "@/app/components/ArticleSummary";
import ArticleNextSteps from "@/app/components/ArticleNextSteps";
import FavoriteButton from "@/app/components/FavoriteButton";
import AdUnit from "@/app/components/AdUnit";
import Link from "next/link";
import { IN_ARTICLE_AD_SLOT } from "@/app/data/adSlots";
import { searchRakutenItems } from "@/lib/rakuten";
import RakutenProducts from "@/app/components/RakutenProducts";

export const metadata = {
  title: "仲間はずれ・仲間分けで育つ考える力｜「どうしてそう思ったの？」の声かけ",
  description:
    "仲間はずれ・仲間分けの問題で、正解だけでなく「どうしてそう思ったの？」と理由を聞いてみた体験を紹介。間違えたときの声かけや、片付けなど生活の中の仲間分けもまとめます。",
  alternates: {
    canonical: "/blog/nakama-hazure-benefits",
  },
};

export default async function Page() {
  const products = await searchRakutenItems("知育 仲間分け 幼児", 3);

  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 to-white p-6">
      <ArticleSchema
        title="仲間はずれ・仲間分けで育つ考える力｜「どうしてそう思ったの？」の声かけ｜わくたん"
        description="仲間はずれ・仲間分けの問題で、正解だけでなく「どうしてそう思ったの？」と理由を聞いてみた体験を紹介。間違えたときの声かけや、片付けなど生活の中の仲間分けもまとめます。"
        slug="nakama-hazure-benefits"
        datePublished="2026-11-08"
        dateModified="2026-11-08"
      />

      <article className="max-w-4xl mx-auto">

        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-8 rounded-3xl shadow-md mb-8">

          <div className="text-5xl mb-3">🧩</div>

          <h1 className="text-4xl font-extrabold text-orange-700 mb-3">
            仲間はずれ・仲間分けで育つ考える力｜「どうしてそう思ったの？」の声かけ
          </h1>

          <p className="text-lg text-gray-700">
            正解だけでなく、「どんなルールで分けたか」を聞いてみる
          </p>

        </div>

    <ArticleByline dateModified="2026-11-08" />

    <ArticleSummary
      worry="仲間はずれや仲間分けの問題で間違えたとき、どう声をかければいいか分かりません。"
      answer="すぐに「違うよ」と言わず、「ほかの絵は何の仲間かな？」「この3つにはどんな共通点があるかな？」と聞いてみましょう。正解したときも、「どうしてこれだと思ったの？」と理由を聞くと、子どもなりの考え方が見えてきます。"
      steps={["正解したときも、「どうしてこれだと思ったの？」と理由を聞く", "間違えたら、すぐ「違うよ」と言わず、「ほかの絵は何の仲間かな？」と聞く", "正解が一つに決まらないときは、「どういうルールで分けたの？」と聞く", "何度考えても分からず嫌になったら、無理に続けない"]}
    />

    <ArticleToc
      items={[{"id": "section-1", "text": "「どうしてこれだと思ったの？」と聞いてみた"}, {"id": "section-2", "text": "間違えたときの声かけ"}, {"id": "section-3", "text": "生活の中の仲間分け"}, {"id": "section-4", "text": "よくある質問"}]}
    />

        <p className="leading-8 mb-4">
          果物・動物・乗り物などの絵が並んだ中から、仲間はずれを探す。仲間ごとに分ける。わくたんの「なかまはずれ」「なかまわけ」は、そんな問題です。正解したかどうかだけでなく、「どう考えたか」に目を向けると、子どもの考え方が見えてきます。この記事では、わが家での声かけと、生活の中の仲間分けをまとめます。
        </p>

        <h2 id="section-1" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          「どうしてこれだと思ったの？」と聞いてみた
        </h2>

        <p className="leading-8 mb-4">
          果物や乗り物、動物などの絵が並んだ問題で、仲間はずれを探す遊びをすることがあります。例えば、りんご・みかん・バナナ・自動車の絵が並んでいたら、自動車を選ぶことが多いです。「どうしてこれだと思ったの？」と聞くと、「車は食べられないから」と答えてくれました。
        </p>

        <p className="leading-8 mb-4">
          以前は、正解したかどうかだけを見ていましたが、理由を聞いてみると、子どもなりに共通点を考えていることが分かります。同じ問題でも、「赤いものはどれ？」という別の視点で考えることもあります。正解が一つに決まらない場合は、どういうルールで分けたのかを聞くようにしています。
        </p>

<h2 id="section-2" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          間違えたときの声かけ
        </h2>

        <p className="leading-8 mb-4">
          間違えたときに、すぐ「違うよ」と言わないようにしています。例えば、動物の仲間分けで乗り物を選んでしまったときは、「ほかの絵は何の仲間かな？」「この3つにはどんな共通点があるかな？」と聞いてみます。それでも難しければ、一緒に絵を指さしながら、名前を確認します。
        </p>

        <p className="leading-8 mb-4">
          以前は、正解を教えてしまうこともありましたが、今は、子どもが自分で気づく時間を少し取るようにしています。ただし、何度考えても分からず、嫌になってしまうときは、無理に続けません。仲間分けは、正解を覚えるだけでなく、違いや共通点に気づくことも楽しんでほしいと思っています。
        </p>

<h2 id="section-3" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          生活の中の仲間分け
        </h2>

        <p className="leading-8 mb-4">
          おもちゃの片付けで、仲間分けをすることがあります。例えば、ブロックはブロックの箱、車のおもちゃは車のおもちゃの場所、というように、種類ごとに分けて片付けます。最初から細かく分類するのは難しいので、「これはどこに戻そうか？」と聞きながら、一緒に片付けています。
        </p>

        <p className="leading-8 mb-4">
          また、洗濯物を片付けるときに、靴下を集めたり、同じ人の服をまとめたりすることもあります。こうした日常の作業でも、同じものを集めたり、違うものを分けたりする経験ができます。ドリルの問題だけで練習するのではなく、生活の中でも、自然に取り入れています。
        </p>

        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-xl my-6">
          <p className="font-bold mb-2">
            ✏️ ドリルで試してみる
          </p>
          <p>
            <Link href="/4/nakamahazure" className="text-orange-600 font-bold hover:underline">4歳向けなかまはずれ</Link>は、仲間はずれを探す問題、<Link href="/4/nakamawake" className="text-orange-600 font-bold hover:underline">4歳向け仲間分け</Link>は、仲間ごとに分ける問題です。「どうしてそう思ったの？」と、理由も聞いてみてください。
          </p>
        </div>

<h2 id="section-4" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          よくある質問
        </h2>

        <div className="space-y-4 mb-6">
          <div>
            <p className="font-bold">Q. 間違えたとき、すぐに正解を教えた方がいいですか？</p>
            <p className="leading-7 text-gray-700">A. わが家では、すぐに「違うよ」と言わず、「ほかの絵は何の仲間かな？」「この3つにはどんな共通点があるかな？」と聞くようにしています。それでも難しければ、一緒に絵を指さしながら、名前を確認します。</p>
          </div>
          <div>
            <p className="font-bold">Q. 正解が一つに決まらないときは、どうすればいいですか？</p>
            <p className="leading-7 text-gray-700">A. わが家では、どういうルールで分けたのかを聞くようにしています。同じ問題でも、「赤いものはどれ？」のように、別の視点で考えることもあります。</p>
          </div>
          <div>
            <p className="font-bold">Q. 生活の中で、仲間分けの経験を増やすには？</p>
            <p className="leading-7 text-gray-700">A. わが家では、おもちゃの片付けで、「これはどこに戻そうか？」と聞きながら、種類ごとに分けています。洗濯物で、靴下を集めたり、同じ人の服をまとめたりすることもあります。</p>
          </div>
        </div>

        <div className="bg-green-50 p-6 rounded-2xl border mt-10">
          <p className="font-bold mb-3">🧩 この記事のポイント</p>
          <ul className="list-disc ml-6 space-y-2 leading-7">
            <li>正解したときも、「どうしてそう思ったの？」と理由を聞いてみる</li>
            <li>間違えても、すぐ「違うよ」と言わず、共通点を一緒に考える</li>
            <li>正解が一つに決まらないときは、「どんなルールで分けたか」を聞く</li>
            <li>片付けや洗濯物など、生活の中でも仲間分けの経験ができる</li>
          </ul>
        </div>

        <div className="text-xs text-gray-400 mt-4 text-right">
          公開日：2026年11月8日　/　最終更新日：2026年11月8日
        </div>

        <ArticleNextSteps
          drills={[{"href": "/4/nakamahazure", "label": "4歳向けなかまはずれを見る", "desc": "絵を見て、仲間はずれを探す問題。"}, {"href": "/4/nakamawake", "label": "4歳向け仲間分け", "desc": "分類する力を育てる、遊びに近い問題。"}, {"href": "/5/nakamawake", "label": "5歳向け仲間分け", "desc": "4歳の問題に慣れてきたら、次のステップとして。"}]}
          articles={[{"slug": "nazonazo-play", "desc": "なぞなぞ遊びの始め方。4〜5歳の出し方とヒントのコツ。"}, {"slug": "educational-play", "desc": "幼児におすすめの知育遊び。準備いらずのものから。"}, {"slug": "almost-can-do", "desc": "「あと少しでできそう」を見極めるコツ。"}, {"slug": "kakekoe-collection", "desc": "勉強嫌いにならない声かけ集。"}]}
        />

        <RakutenProducts items={products} title="仲間分けを楽しめる知育グッズ" />
        <AdUnit slot={IN_ARTICLE_AD_SLOT} className="my-8" />
        <FavoriteButton href="/blog/nakama-hazure-benefits" title="仲間はずれ・仲間分けで育つ考える力｜「どうしてそう思ったの？」の声かけ" />
        <RelatedArticles currentSlug="nakama-hazure-benefits" />

      </article>

    </main>
  );
}
