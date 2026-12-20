import Link from "next/link";
import RelatedArticles from "@/app/components/RelatedArticles";
import ArticleSchema from "@/app/components/ArticleSchema";
import ArticleByline from "@/app/components/ArticleByline";
import ArticleToc from "@/app/components/ArticleToc";
import ArticleSummary from "@/app/components/ArticleSummary";
import ArticleNextSteps from "@/app/components/ArticleNextSteps";
import FavoriteButton from "@/app/components/FavoriteButton";
import AdUnit from "@/app/components/AdUnit";
import { IN_ARTICLE_AD_SLOT} from "@/app/data/adSlots";

const title = "お年玉の渡し方と使い方の声かけ｜4〜6歳に金額より先に伝えたいこと";
const description =
"お年玉は金額の目安より、渡し方と使い方の決め方が大切です。4〜6歳への声かけ、使う・貯める・分けるの分け方、親が預かるときの伝え方を、家庭の方針を尊重する形で整理します。";

export const metadata = {
title,
description,
alternates: {
canonical: "/blog/otoshidama-watashikata",
},
openGraph: {
title,
description,
url: "https://wakutan.vercel.app/blog/otoshidama-watashikata",
siteName: "わくたん",
locale: "ja_JP",
type: "article",
images: [{ url: "/og.png", width: 1200, height: 630, alt: "わくたん" }],
},
twitter: {
card: "summary_large_image",
title,
description,
images: ["/og.png"],
},
};

export default function Page() {
return (
<main className="min-h-screen bg-gradient-to-b from-yellow-50 to-white p-6">
<ArticleSchema
title="お年玉の渡し方と使い方の声かけ｜4〜6歳に金額より先に伝えたいこと｜わくたん"
description={description}
slug="otoshidama-watashikata"
datePublished="2026-12-18"
dateModified="2026-12-18"
/>

<article className="max-w-4xl mx-auto">
<div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-8 rounded-3xl shadow-md mb-8">
<div className="text-5xl mb-3">🧧</div>

<h1 className="text-4xl font-extrabold text-orange-700 mb-3">
お年玉の渡し方と使い方の声かけ
</h1>

<p className="text-lg text-gray-700">
金額より先に、「ありがとう」と使い方を決める
</p>
</div>

<ArticleByline dateModified="2026-12-18" />

<ArticleSummary
worry="お年玉は、いくら渡せばいいのでしょうか。もらったお年玉を子どもに全部使わせていいのか、親が預かるべきかも迷います。"
answer="金額に決まった正解はありません。家庭や親戚との関係で決めて大丈夫です。大切なのは、渡すときに「ありがとう」を伝えることと、使う前に使い方を一緒に決めることです。使う分・貯める分・分ける分に分けると、4〜6歳でもお金の流れが見えやすくなります。"
steps={[
"金額は家庭の方針で決める。比べない",
"渡すときに感謝と使い方を一緒に決める",
"使う・貯める・分けるに分けて見える化する",
]}
/>

<ArticleToc
items={[
{ id: "section-1", text: "金額の目安より先に決めること"},
{ id: "section-2", text: "渡し方と声かけ"},
{ id: "section-3", text: "使い方を「使う・貯める・分ける」に分ける"},
{ id: "section-4", text: "親が預かるときの伝え方"},
{ id: "section-5", text: "よくある質問"},
]}
/>

<p className="text-lg leading-8 mb-6">
お正月が近づくと、お年玉の金額や渡し方で迷う家庭は少なくありません。4〜6歳は、お金の存在は分かっても、金額の大きさや貯める意味はまだつかみにくい年齢です。この記事では、金額の正解を探すのではなく、渡し方と使い方の決め方を整理します。
</p>

<blockquote className="border-l-8 border-orange-400 bg-orange-50 p-5 rounded-r-2xl my-8">
<p className="text-xl font-bold leading-8">お年玉は、金額より先に「ありがとう」と使い方を決める。</p>
<p className="leading-7 text-gray-700 mt-2">いくらもらったかより、誰からもらって、何に使うかを決める経験が、お金の学びの入口になります。</p>
</blockquote>

<h2 id="section-1" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
金額の目安より先に決めること
</h2>

<p className="leading-8 mb-4">
お年玉の金額に、全国共通の決まりはありません。家庭の事情、親戚との距離、きょうだいの人数で変わります。相場の情報は参考にはなりますが、「よそと違うから間違い」というものではありません。
</p>

<ul className="list-disc ml-6 space-y-2 leading-8 mb-6">
<li><strong>親戚同士で足並みをそろえる</strong>：もらう側・渡す側で金額差が大きいと、子ども同士の比較につながります。事前に大人同士で軽く相談できると穏やかです</li>
<li><strong>きょうだい間は理由を説明できる形に</strong>：年齢で金額を変える場合は、「大きくなったら増えるよ」と先に伝えておくと納得しやすくなります</li>
<li><strong>金額を子どもの前で比べない</strong>：「あの子はたくさんもらった」といった比較は、お年玉を金額競争にしてしまいます</li>
</ul>

<p className="leading-8 mb-4">
お金の教育を何歳から始めるかは
<Link href="/blog/money-education-age" className="text-orange-600 font-bold hover:underline">子どものお金の教育は何歳から？</Link>
、硬貨の見分けから教える進め方は
<Link href="/blog/okane-oshie-kata" className="text-orange-600 font-bold hover:underline">お金の教え方｜硬貨の理解は何歳から？</Link>
をご覧ください。
</p>

<h2 id="section-2" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
渡し方と声かけ
</h2>

<p className="leading-8 mb-4">
お年玉は、もらう場面そのものが学びの場です。金額の確認より先に、次の2つを伝えると流れが整います。
</p>

<ul className="list-disc ml-6 space-y-2 leading-8 mb-6">
<li><strong>誰からもらったかを言葉にする</strong>：「おじいちゃんからだよ。ありがとうを言おうね」と、くれた人と気持ちを結びつけます</li>
<li><strong>その場で開けて金額を言わない</strong>：もらった場で金額を確認したり比べたりしない約束を、先に伝えておきます</li>
<li><strong>使い方を決める日を決める</strong>：「家に帰ってから、何に使うか一緒に考えようね」と、使う前に考える時間を作ります</li>
</ul>

<p className="leading-8 mb-4">
買い物の場面でお金のやり取りを練習する遊びは
<Link href="/blog/shopping-play-benefits" className="text-orange-600 font-bold hover:underline">買い物ごっこで育つ力</Link>
で紹介しています。お小遣いを始める時期については
<Link href="/blog/allowance-timing" className="text-orange-600 font-bold hover:underline">お小遣い、いつから始める？</Link>
をご覧ください。
</p>

<h2 id="section-3" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
使い方を「使う・貯める・分ける」に分ける
</h2>

<p className="leading-8 mb-4">
もらったお年玉は、全部を一度に使う前に、3つに分けると流れが見えやすくなります。割合に決まりはないので、家庭の方針と子どもの希望で決めてください。
</p>

<div className="overflow-x-auto my-6">
<table className="w-full text-left border-collapse bg-white rounded-2xl overflow-hidden shadow-sm">
<thead>
<tr className="bg-orange-100">
<th className="p-3 font-bold">分け方</th>
<th className="p-3 font-bold">中身の例</th>
<th className="p-3 font-bold">声かけの例</th>
</tr>
</thead>
<tbody>
<tr className="border-t">
<td className="p-3 font-bold">使う分</td>
<td className="p-3">欲しいものを1つ選んで買う</td>
<td className="p-3">「何が一番欲しい？」と選ぶ経験を大切にする</td>
</tr>
<tr className="border-t">
<td className="p-3 font-bold">貯める分</td>
<td className="p-3">貯金箱や通帳に入れて残す</td>
<td className="p-3">「大きくなったときのために残しておこうね」</td>
</tr>
<tr className="border-t">
<td className="p-3 font-bold">分ける分</td>
<td className="p-3">家族への小さな贈り物や、寄付など</td>
<td className="p-3">「誰かを喜ばせる使い方もあるよ」</td>
</tr>
</tbody>
</table>
</div>

<p className="leading-8 mb-4">
使う分で買い物をするときは、値段と持っているお金を比べる練習にもなります。数の感覚の育ち方は
<Link href="/blog/suuji-gainen-itsukara" className="text-orange-600 font-bold hover:underline">数字の概念は何歳から？</Link>
をご覧ください。お金の問題に挑戦したい場合は、年齢別のドリルから
<Link href="/6" className="text-orange-600 font-bold hover:underline">6歳向けドリル</Link>
が入口になります。
</p>

<h2 id="section-4" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
親が預かるときの伝え方
</h2>

<p className="leading-8 mb-4">
小さいうちは、お年玉の大部分を親が預かる家庭も多いと思います。その場合は、「取り上げる」のではなく「預かる」形で伝えることが大切です。
</p>

<ul className="list-disc ml-6 space-y-2 leading-8 mb-6">
<li><strong>預かる理由を伝える</strong>：「なくさないように、大きくなったら渡すね」と先に説明します</li>
<li><strong>記録を見せる</strong>：通帳やメモに金額と預かった日を書き、子どもが見られる形にします</li>
<li><strong>使う分は子どもの手元に残す</strong>：全部を預かると、使う経験がなくなります。少額でも自分で選んで使う分を残します</li>
</ul>

<div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-xl my-6">
<p className="font-bold mb-2">💡 ポイント</p>
<p>
お年玉の扱いに唯一の正解はありません。家庭の方針を決めて、その理由を子どもに言葉で伝えることが一番大切です。方針が伝わっていれば、金額の大小は大きな問題になりません。
</p>
</div>

<h2 id="section-5" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
よくある質問
</h2>

<div className="space-y-4 mb-6">
<div>
<p className="font-bold">Q. 4〜6歳のお年玉はいくらが目安ですか？</p>
<p className="leading-7 text-gray-700">A. 決まった目安はありません。家庭や親戚との関係で決めて大丈夫です。大切なのは金額より、渡し方と使い方の決め方です。</p>
</div>
<div>
<p className="font-bold">Q. もらったお年玉を全部使わせてもいいですか？</p>
<p className="leading-7 text-gray-700">A. 家庭の方針によります。使う・貯める・分けるに分けて、使う分を自分で選ぶ経験を残す形が、学びと満足のバランスを取りやすくなります。</p>
</div>
<div>
<p className="font-bold">Q. きょうだいで金額が違うと不公平になりませんか？</p>
<p className="leading-7 text-gray-700">A. 年齢で変える場合は、「大きくなったら増える」と先に伝えておくと納得しやすくなります。理由が説明できる形にすることが大切です。</p>
</div>
<div>
<p className="font-bold">Q. お年玉をきっかけにお金の練習はできますか？</p>
<p className="leading-7 text-gray-700">A. 硬貨の見分けや、値段と持っているお金の比較など、日常の買い物の中で少しずつ練習できます。買い物ごっこも入口になります。</p>
</div>
</div>

<div className="bg-green-50 p-6 rounded-2xl border mt-10">
<h3 className="font-bold text-xl mb-3">💭 振り返ってみると</h3>

<ul className="list-disc ml-6 space-y-2">
<li>金額に正解はない。家庭の方針で決め、比べない</li>
<li>渡すときに「ありがとう」と使い方を一緒に決める</li>
<li>使う・貯める・分けるに分けると流れが見える</li>
<li>親が預かる場合は理由と記録を見せる</li>
</ul>
</div>

<div className="text-xs text-gray-400 mt-4 text-right">
公開日：2026年12月18日　/　最終更新日：2026年12月18日
</div>

<ArticleNextSteps
drills={[
{ href: "/6", label: "6歳向けドリルを見る", desc: "お金や数の問題への入口。"},
{ href: "/ohanashi", label: "おはなしクイズで遊ぶ", desc: "聞く力を遊びの形で練習。"},
{ href: "/game", label: "ゲームモードで遊ぶ", desc: "クイズに答えて生き物を育てるモード。"},
]}
articles={[
{ slug: "okane-oshie-kata", desc: "お金の教え方｜硬貨の理解は何歳から？"},
{ slug: "money-education-age", desc: "子どものお金の教育は何歳から？"},
{ slug: "shopping-play-benefits", desc: "買い物ごっこで育つ力。"},
]}
/>

<AdUnit slot={IN_ARTICLE_AD_SLOT} className="my-8" />
<FavoriteButton href="/blog/otoshidama-watashikata" title={title} />
<RelatedArticles currentSlug="otoshidama-watashikata" />
</article>
</main>
);
}
