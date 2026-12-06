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

export const metadata = {
title: "たし算はいつから？年長〜入学前の目安と、家でできる遊び方",
description:
"幼児のたし算はいつから始めるのが目安か。始める前に育てたい数の土台、年齢別の目安、おやつやサイコロでできる遊び方を、個人差が大きいことを前提にまとめました。",
alternates: {
canonical: "/blog/tashizan-itsukara",
},
};

export default function Page() {
return (
<main className="min-h-screen bg-gradient-to-b from-yellow-50 to-white p-6">
<ArticleSchema
title="たし算はいつから？年長〜入学前の目安と、家でできる遊び方｜わくたん"
description="幼児のたし算はいつから始めるのが目安か。始める前に育てたい数の土台、年齢別の目安、おやつやサイコロでできる遊び方を、個人差が大きいことを前提にまとめました。"
slug="tashizan-itsukara"
datePublished="2026-12-06"
dateModified="2026-12-06"
/>

<article className="max-w-4xl mx-auto">
<div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-8 rounded-3xl shadow-md mb-8">
<div className="text-5xl mb-3">➕</div>

<h1 className="text-4xl font-extrabold text-orange-700 mb-3">
たし算はいつから？年長〜入学前の目安と、家でできる遊び方
</h1>

<p className="text-lg text-gray-700">
式の練習より先に育てたい「数の土台」から考える、無理のない始め方です
</p>
</div>

<ArticleByline dateModified="2026-12-06" />

<ArticleSummary
worry="年長になったので、そろそろたし算を始めたほうがいいのでしょうか。周りの子が計算している話を聞くと焦ります。"
answer="たし算を始める目安は年齢よりも、「10まで数えられる」「ものの数を数えられる」といった数の土台が育っているかどうかです。土台ができていれば、合わせる遊びから自然にたし算へつながっていきます。年齢別の目安と遊び方を紹介します。"
steps={[
"たし算を始める目安を知る",
"年齢別の目安を確認する",
"たし算の前に育てたい数の土台を知る",
"家でできる遊び方を試す",
]}
/>

<ArticleToc
items={[
{ id: "section-1", text: "たし算を始める目安は「数の土台」"},
{ id: "section-2", text: "年齢別の目安"},
{ id: "section-3", text: "たし算の前に育てたい3つの力"},
{ id: "section-4", text: "家でできる、たし算につながる遊び方"},
{ id: "section-5", text: "わくたんで練習するなら"},
{ id: "section-6", text: "焦らなくて大丈夫な理由"},
{ id: "section-7", text: "よくある質問"},
]}
/>

<p className="text-lg leading-8 mb-6">
「年長さんになったら、たし算くらいはできないと……」と焦る声をよく聞きます。でも、たし算は式を覚えることから始まるのではありません。この記事では、始める目安と、式の前に育てたい数の土台、家庭でできる遊び方を整理します。数の育ち方には個人差が大きいため、年齢の目安はあくまで参考として読んでください。
</p>

<h2
id="section-1"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
たし算を始める目安は「数の土台」
</h2>

<p className="leading-8 mb-4">
たし算は、「3個と2個を合わせると5個」という、ものの世界の出来事を式にしたものです。だから、式の前に次のような土台が育っているかが目安になります。
</p>

<ul className="list-disc ml-6 space-y-2 mb-6 leading-7">
<li>10くらいまで、順番に数えられる</li>
<li>お皿の上のものを、指さしながら正しく数えられる</li>
<li>「合わせると増える」という感覚を、遊びの中で体験している</li>
</ul>

<p className="leading-8 mb-4">
この土台がある子は、「3＋2」という式を見せなくても、おやつを分け合う場面で自然と合わせる考え方を使い始めます。逆に、数えることがまだ不安定なうちに式だけを練習しても、意味が結びつかず、かえって算数が苦手に感じられることがあります。
</p>

<h2
id="section-2"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
年齢別の目安
</h2>

<div className="overflow-x-auto my-6">
<table className="w-full text-left border-collapse bg-white rounded-2xl overflow-hidden shadow-sm">
<thead>
<tr className="bg-orange-100">
<th className="p-3 font-bold">年齢</th>
<th className="p-3 font-bold">数の育ちの目安</th>
</tr>
</thead>
<tbody>
<tr className="border-t">
<td className="p-3 font-bold">4歳ごろ</td>
<td className="p-3">5〜10まで数える練習の時期。合わせる・分けるは遊びの中で体験する</td>
</tr>
<tr className="border-t">
<td className="p-3 font-bold">5歳ごろ</td>
<td className="p-3">10まで数えられる子が増える。「あわせていくつ？」の問いに指やものを使って答え始める</td>
</tr>
<tr className="border-t">
<td className="p-3 font-bold">年長（6歳）ごろ</td>
<td className="p-3">5までのたし算を、ものを動かしながら理解できる子が増える。入学後に式の学習が本格化する</td>
</tr>
</tbody>
</table>
</div>

<p className="leading-8 mb-4">
繰り返しになりますが、これはあくまで目安で、半年〜1年程度の個人差はふつうにあります。数字そのものの学び方については
<Link
href="/blog/when-start-numbers"
className="text-orange-600 font-bold hover:underline"
>
数字は何歳から覚える？年齢別の教え方を解説
</Link>
でも紹介しています。
</p>

<h2
id="section-3"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
たし算の前に育てたい3つの力
</h2>

<div className="grid sm:grid-cols-3 gap-4 my-6">
<div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
<p className="font-bold mb-2">🔢 数える力</p>
<p className="leading-7">
ものを1つずつ指さして、最後の数が「全部の数」だと分かることが土台です。
</p>
</div>
<div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
<p className="font-bold mb-2">🤲 合わせる経験</p>
<p className="leading-7">
2つのグループを1つにすると増える、という体験が、たし算の意味そのものです。
</p>
</div>
<div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
<p className="font-bold mb-2">⚖️ 比べる力</p>
<p className="leading-7">
「どっちが多い？」が分かると、数の大小の感覚が育ち、計算の見当もつけやすくなります。
</p>
</div>
</div>

<p className="leading-8 mb-4">
数が苦手に感じるときの関わり方は
<Link
href="/blog/5year-number-weak"
className="text-orange-600 font-bold hover:underline"
>
5歳で数が苦手なとき、家庭でできること
</Link>
でも紹介しています。土台づくりは、式の練習より遠回りに見えて、実は近道です。
</p>

<h2
id="section-4"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
家でできる、たし算につながる遊び方
</h2>

<p className="leading-8 mb-4">
特別な教材は要りません。日常の場面に「合わせる」体験がたくさんあります。
</p>

<ul className="list-disc ml-6 space-y-2 mb-6 leading-7">
<li><span className="font-bold">おやつ合わせ</span>：「いちご3個と2個、お皿に全部でいくつ？」と、実際に動かして数える</li>
<li><span className="font-bold">サイコロ2つ</span>：出た目を合わせて数える。すごろくのコマを進める動きとセットで体験できる</li>
<li><span className="font-bold">買い物ごっこ</span>：「2円と3円で、いくらになる？」お金の計算遊びは、合わせる経験の宝庫</li>
<li><span className="font-bold">指で確かめる</span>：指を使って数えるのは悪いことではありません。数える道具として堂々と使って大丈夫です</li>
</ul>

<div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-xl my-6">
<p className="font-bold mb-2">💡 ポイント</p>
<p>
最初は「式」ではなく「言葉」で問いかけるのがコツです。「あわせていくつ？」に、ものや指を使って答えられるようになってから、3＋2のような式の形を見せると、意味と記号が結びつきやすくなります。
</p>
</div>

<h2
id="section-5"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
わくたんで練習するなら
</h2>

<p className="leading-8 mb-4">
わくたんのゲームモード「いきものといっしょ」には、「たしざん」「ひきざん」「くらべっこ」のクイズがあります。クイズで遊ぶとサイト内通貨がたまり、生き物を育てられるので、「合わせる」経験を遊びの中で繰り返せます。
</p>

<p className="leading-8 mb-4">
紙で取り組みたい場合は、
<Link href="/print" className="text-orange-600 font-bold hover:underline">
印刷して使うページ
</Link>
から今日のドリルを印刷できます。入学が近づいたら、くり上がりの仕組みを紹介するページも用意していますが、これは入学後の学習に合わせてで十分です。先取りよりも、土台を固めることを優先してください。
</p>

<h2
id="section-6"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
焦らなくて大丈夫な理由
</h2>

<p className="leading-8 mb-4">
たし算の本格的な学習は、小学校1年生で全員が同じスタートラインから始まります。入学前に式が速く解けることよりも、「数は面白い」「合わせると増えるのは当たり前」という感覚を持っていることのほうが、その後の伸びを支えます。
</p>

<p className="leading-8 mb-4">
周りの子と比べて焦る気持ちが出てきたら、
<Link
href="/blog/sansu-weak-6year"
className="text-orange-600 font-bold hover:underline"
>
6歳で算数が苦手でも大丈夫！小学校でつまずかない土台の作り方
</Link>
も読んでみてください。土台づくりの考え方は同じです。
</p>

<h2
id="section-7"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
よくある質問
</h2>

<div className="space-y-4 mb-6">
<div>
<p className="font-bold">Q. 年長でたし算ができないと、入学後に困りますか？</p>
<p className="leading-7 text-gray-700">
A.
たし算は小学1年生の授業で基礎から学ぶ内容です。入学前に式が解ける必要はありません。10まで数えられる、ものを正しく数えられるといった土台のほうが大切です。
</p>
</div>
<div>
<p className="font-bold">Q. 指を使って数えるのはやめさせるべきですか？</p>
<p className="leading-7 text-gray-700">
A.
やめさせる必要はありません。指は、数を目に見える形にする大切な道具です。経験が増えるにつれて、自然と頭の中で数えられるようになっていきます。
</p>
</div>
<div>
<p className="font-bold">Q. ひき算はいつからですか？</p>
<p className="leading-7 text-gray-700">
A.
「残りいくつ？」という形で、たし算と同じ時期に遊びの中で体験できます。式としてのひき算も小学1年生の内容なので、たし算と同じく土台づくりを優先してください。
</p>
</div>
<div>
<p className="font-bold">Q. くり上がりのたし算まで進めておくべきですか？</p>
<p className="leading-7 text-gray-700">
A.
入学前にくり上がりまで進める必要はありません。5までの、さらに10までのたし算を「意味が分かって」できることが先です。先取りよりも、土台の確かさを優先しましょう。
</p>
</div>
</div>

<div className="bg-green-50 p-6 rounded-2xl border mt-10">
<h3 className="font-bold text-xl mb-3">💭 振り返ってみると</h3>

<ul className="list-disc ml-6 space-y-2">
<li>たし算を始める目安は年齢より「数の土台」が育っているかどうか</li>
<li>数える・合わせる・比べるの3つが、式の学習の土台になる</li>
<li>おやつやサイコロなど、日常の「合わせる」体験がそのまま練習になる</li>
<li>本格的な学習は小学校で全員が同じスタート。焦らず土台を固めることが近道</li>
</ul>
</div>

<div className="text-xs text-gray-400 mt-4 text-right">
公開日：2026年12月6日　/　最終更新日：2026年12月6日
</div>

<ArticleNextSteps
drills={[
{
href: "/game",
label: "ゲームでたし算クイズ",
desc: "「いきものといっしょ」の「たしざん」クイズで、遊びながら合わせる経験を繰り返せます。",
},
{
href: "/6",
label: "6歳向けドリルを見る",
desc: "年長さん向けに、かずの問題をジャンル別に用意しています。",
},
{
href: "/5",
label: "5歳向けドリルを見る",
desc: "数える・比べる問題から、無理なく始められます。",
},
]}
articles={[
{
slug: "when-start-numbers",
desc: "数字を覚える時期と年齢別の教え方。",
},
{
slug: "5year-number-weak",
desc: "数が苦手なとき、家庭でできること。",
},
{
slug: "sansu-weak-6year",
desc: "小学校でつまずかない土台の作り方。",
},
]}
/>

<AdUnit slot={IN_ARTICLE_AD_SLOT} className="my-8" />
<FavoriteButton
href="/blog/tashizan-itsukara"
title="たし算はいつから？年長〜入学前の目安と、家でできる遊び方"
/>
<RelatedArticles currentSlug="tashizan-itsukara" />
</article>
</main>
);
}
