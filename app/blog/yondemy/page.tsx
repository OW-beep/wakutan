import Link from "next/link";
import RelatedArticles from "@/app/components/RelatedArticles";
import ArticleSchema from "@/app/components/ArticleSchema";
import ArticleByline from "@/app/components/ArticleByline";
import ArticleToc from "@/app/components/ArticleToc";
import ArticleSummary from "@/app/components/ArticleSummary";
import ArticleNextSteps from "@/app/components/ArticleNextSteps";
import FavoriteButton from "@/app/components/FavoriteButton";
import AdUnit from "@/app/components/AdUnit";
import A8CampaignBanner from "@/app/components/A8CampaignBanner";
import { IN_ARTICLE_AD_SLOT} from "@/app/data/adSlots";

export const metadata = {
title: "子どもが同じ本ばかり読む…読書の幅を広げるには？本選びを手伝ってくれる仕組み",
description:
"子どもが同じ本ばかり読む、読書の幅が広がらない…。原因の多くは「本選び」です。本選びを手伝うオンライン習い事「ヨンデミー」の料金（月額2,980円・税込）・対象年齢・30日無料体験の条件を公式情報でまとめ、向いている家庭・向いていない家庭も正直に紹介します。",
alternates: {
canonical: "/blog/yondemy",
},
};

const A8_LINK =
"https://px.a8.net/svt/ejp?a8mat=4BGWQB+EMBBEI+5JTC+5Z6WX";
const A8_IMG =
"https://www20.a8.net/svt/bgt?aid=261129395959&wid=006&eno=01&mid=s00000025896001004000&mc=1";
const A8_PIXEL =
"https://www18.a8.net/0.gif?a8mat=4BGWQB+EMBBEI+5JTC+5Z6WX";

export default function Page() {
return (
<main className="min-h-screen bg-gradient-to-b from-yellow-50 to-white p-6">
<ArticleSchema
title="子どもが同じ本ばかり読む…読書の幅を広げるには？本選びを手伝ってくれる仕組み｜わくたん"
description="子どもが同じ本ばかり読む、読書の幅が広がらない…。原因の多くは「本選び」です。本選びを手伝うオンライン習い事「ヨンデミー」の料金（月額2,980円・税込）・対象年齢・30日無料体験の条件を公式情報でまとめ、向いている家庭・向いていない家庭も正直に紹介します。"
slug="yondemy"
datePublished="2026-12-06"
dateModified="2026-12-08"
/>

<article className="max-w-4xl mx-auto">
<div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-8 rounded-3xl shadow-md mb-8">
<div className="text-5xl mb-3">📚</div>

<h1 className="text-4xl font-extrabold text-orange-700 mb-3">
子どもが同じ本ばかり読む…読書の幅を広げるには？本選びを手伝ってくれる仕組み
</h1>

<p className="text-lg text-gray-700">
読書の幅が広がらない原因は「本選び」にあります。選び方を手伝ってくれる仕組みを、公式情報をもとに中立に紹介します
</p>
</div>

<div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 text-sm leading-6 text-gray-700">
<span className="font-bold"></span>
この記事はプロモーションを含みます。記事内のリンクからお申し込みがあった場合、わくたんに収益が発生することがあります。料金や内容は公式情報をもとに記載し、良い点だけでなく注意点もあわせて紹介しています。
</div>

<ArticleByline dateModified="2026-12-08" />

<ArticleSummary
worry="子どもが同じシリーズの本ばかり読んで、読書の幅が広がりません。新しい本を探す時間も、なかなか取れなくて…。"
answer="幅が広がらない原因の多くは「次に読む本」が決まらないことです。本選びを手伝ってくれる仕組みとして、AI先生が子どものレベルと好みに合う本をおすすめするオンライン習い事「ヨンデミー」（対象の目安6〜12歳、月額2,980円・税込、最初の30日間は無料体験）を、公式情報をもとに紹介します。"
steps={[
"読書の幅が広がらない理由を整理する",
"本選びを手伝う仕組み（ヨンデミー）と、始めどきを確認する",
"料金と無料体験の条件を確認する",
"気になったら、まず30日間の無料体験で様子を見る",
]}
/>

<ArticleToc
items={[
{ id: "section-1", text: "ヨンデミーとは？どんな習い事？"},
{ id: "section-2", text: "ヨンデミーは何歳から？年長・小学生との関係"},
{ id: "section-3", text: "ヨンデミーの料金と無料体験の条件"},
{ id: "section-4", text: "口コミで言われがちなこと"},
{ id: "section-5", text: "向いている家庭・向いていない家庭"},
{ id: "section-6", text: "読み聞かせ・紙の学びとの使い分け"},
{ id: "experience", text: "わが家の体験：5歳の上の子がヨンデミーを使ってみて"},
{ id: "section-7", text: "まずは30日間の無料体験で確認を"},
{ id: "section-8", text: "よくある質問"},
]}
/>

<p className="text-lg leading-8 mb-6">
「うちの子、本をほとんど読まなくて……」——小学校に入ってから、こんな悩みを持つご家庭は少なくありません。その解決策として口コミで話題になっているのが、読書に特化したオンライン習い事「ヨンデミー」です。この記事では、料金・対象年齢・無料体験の条件を公式情報をもとに整理し、わくたんの読者（4〜6歳の保護者）にとっての位置づけも正直にお伝えします。
</p>

<h2
id="section-1"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
ヨンデミーとは？どんな習い事？
</h2>

<p className="leading-8 mb-4">
ヨンデミーは、株式会社Yondemyが運営する、子どもが読書にハマることを目指すオンライン習い事です。ドリルや問題集を解く教材ではなく、「本を読み始める」「読み続ける」という読書習慣そのものを支えるサービスです。
</p>

<p className="leading-8 mb-4">
仕組みの中心は、AI司書「ヨンデミー先生」です。子どもの読書レベルや好みに合わせておすすめの本を提案し、短いミニレッスンで「本の選び方」や「読み方」のコツを伝えます。本そのものはアプリの中で読むのではなく、提案された本を図書館で借りたり書店で用意したりして、紙の本で読む形です。
</p>

<div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-xl my-6">
<p className="font-bold mb-2">💡 ポイント</p>
<p>
「何を読めばいいか分からない」「本を選ぶと偏ってしまう」という最初のつまずきを、AI先生の提案で埋める設計です。本は図書館を使えば追加費用なしで用意できます。
</p>
</div>

<h2
id="section-2"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
ヨンデミーは何歳から？年長・小学生との関係
</h2>

<p className="leading-8 mb-4">
公式の案内では、年齢の制限は設けられておらず、目安は6〜12歳とされています。前提になるのは「ひらがな・カタカナを一人で読めること」。自分で文字を追って本を読めるようになってからが、始めどきです。
</p>

<p className="leading-8 mb-4">
わくたんの読者は4〜6歳が中心なので、正直にお伝えすると、年少・年中のお子さんにはまだ早い場合が多いサービスです。一方で、年長さんでひらがな・カタカナが一人で読める子や、小学校入学を控えた子にとっては、「読み聞かせ」から「自分で読む」への橋渡しとして検討できる選択肢です。上の子（小学生）がいるご家庭なら、そちらが主な対象になります。
</p>

<h2
id="section-3"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
ヨンデミーの料金と無料体験の条件
</h2>

<p className="leading-8 mb-4">
料金はシンプルな月額制です（2026年12月時点の公式情報）。
</p>

<div className="overflow-x-auto my-6">
<table className="w-full text-left border-collapse bg-white rounded-2xl overflow-hidden shadow-sm">
<thead>
<tr className="bg-orange-100">
<th className="p-3 font-bold">項目</th>
<th className="p-3 font-bold">金額・内容</th>
</tr>
</thead>
<tbody>
<tr className="border-t">
<td className="p-3">無料体験</td>
<td className="p-3 font-bold">30日間 0円</td>
</tr>
<tr className="border-t">
<td className="p-3">月額料金</td>
<td className="p-3 font-bold">2,980円（税込）</td>
</tr>
<tr className="border-t">
<td className="p-3">きょうだい割引</td>
<td className="p-3">2人目以降は毎月1,000円引き</td>
</tr>
</tbody>
</table>
</div>

<p className="leading-8 mb-4">
無料体験は、クレジットカードを登録しなくても始められます。カードを登録しないまま30日が過ぎれば自動で利用が止まり、課金されることはありません。「合うかどうか分からないまま契約になる」心配が少ない条件です。入会金や教材費の案内はなく、別途かかるのはおすすめされた本を用意する費用だけです（図書館で借りれば0円）。最新の料金や条件は、必ず公式サイトでご確認ください。
</p>

<div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-xl my-6">
<p className="font-bold mb-2">🔢 数字で見る目安（定量）</p>
<ul className="list-disc ml-5 space-y-1.5 leading-7">
<li>月額2,980円（税込）を1年間続けた場合の目安は、2,980円×12か月＝35,760円です</li>
<li>きょうだい2人目以降は月額1,980円（税込・1,000円引き）で、1年間の目安は23,760円です</li>
<li>本そのものはサービスに含まれません。おすすめされた本を図書館で借りれば本の費用は0円、購入する場合はその分が別途かかります</li>
<li>最初の30日間は無料体験（カード登録なしでも開始でき、そのままでは課金されません）</li>
</ul>
</div>

<A8CampaignBanner href={A8_LINK} imgSrc={A8_IMG} pixelSrc={A8_PIXEL} alt="ヨンデミー" />

<h2
id="section-4"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
口コミで言われがちなこと
</h2>

<p className="leading-8 mb-4">
口コミや紹介記事でよく挙がるのは、「1か月で読む冊数が増えた」という変化と、「本は自分で用意する必要がある」という手間の両方です。冊数の変化には個人差が大きく、公式バナーの「1か月で20冊!?」という訴求も、すべての子に当てはまる数字ではありません。
</p>

<p className="leading-8 mb-4">
また、ヨンデミーは「読解問題を解く力」を直接鍛える教材ではありません。本を読む習慣そのものをつけたい家庭に合ったサービスで、教科の勉強を補いたい場合は、ドリルや通信教育のほうが近道になることもあります。
</p>

<h2
id="section-5"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
向いている家庭・向いていない家庭
</h2>

<div className="grid sm:grid-cols-2 gap-4 my-6">
<div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
<p className="font-bold mb-2">⭕ 向いている家庭</p>
<ul className="list-disc ml-5 space-y-1.5 leading-7">
<li>ひらがな・カタカナは読めるのに、本を手に取らない</li>
<li>読む本が偏っていて、選書に困っている</li>
<li>図書館通いと組み合わせて読書習慣をつけたい</li>
</ul>
</div>
<div className="bg-rose-50 border border-rose-100 rounded-2xl p-5">
<p className="font-bold mb-2">△ 向いていないかもしれない家庭</p>
<ul className="list-disc ml-5 space-y-1.5 leading-7">
<li>まだ一人で文字を読む段階ではない（年少・年中など）</li>
<li>すでに本が大好きで、自分で選んで読めている</li>
<li>読解問題など教科の力を直接伸ばしたい</li>
</ul>
</div>
</div>

<h2
id="section-6"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
読み聞かせ・紙の学びとの使い分け
</h2>

<p className="leading-8 mb-4">
幼児期の「読み聞かせ」は、言葉や文字への興味を育てる大切な土台です。ヨンデミーは、その先の「自分で読む」段階を支えるもので、読み聞かせの代わりではありません。わくたんでは、読み聞かせを無理なく続けるコツを
<Link
href="/blog/picture-book-reading"
className="text-orange-600 font-bold hover:underline"
>
絵本の読み聞かせ、無理なく続けるコツ
</Link>
の記事で紹介しています。まずは読み聞かせで本の楽しさに触れ、一人読みが始まったらヨンデミーのような仕組みを検討する、という順番が自然です。
</p>

<h2
id="experience"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
わが家の体験：5歳の上の子がヨンデミーを使ってみて
</h2>

<p className="leading-8 mb-4">
ここからは、わくたん運営者のわが家の体験です。使っているのは上の子で、5歳になったころから月額制のプランで始め、現在も続けています。
</p>

<p className="leading-8 mb-4">
もともと寝る前の読み聞かせはしていましたが、親が選んだ本を読むことが中心でした。本人も絵本は好きでしたが、自分で本棚から選ぶと、いつも同じシリーズやお気に入りの本になりがちで、私が新しい本を勧めても「それはいい」と断られることがあります。もう少し違うジャンルにも興味を持ってほしいと思ったことと、3人きょうだいの育児で、毎回図書館や書店で子どもに合う本を探す時間を確保するのが簡単ではなかったことが、始めたきっかけです。
</p>

<p className="leading-8 mb-4">
使ってみて一番変わったのは、本を選ぶときの幅が少し広がったことです。ヨンデミーで紹介された本をきっかけに、今まであまり選ばなかったお話にも興味を持つようになりました。親が勧めるより、サービスを通じて紹介された本のほうが、本人が自分から見てみようとすることがあります。読み聞かせの途中で「これどういう意味？」「このあとどうなるの？」と聞いてくることもあり、内容について話す時間が増えたのはよかったです。
</p>

<p className="leading-8 mb-4">
正直にお伝えすると、読む冊数が毎月大幅に増えたというわけではありません。忙しい日は読まないこともありますし、気に入った本を何度も読みたがることもあります。それでも、以前より新しい本を試すことへの抵抗は少なくなったように感じています。
</p>

<p className="leading-8 mb-4">
AI先生のサポートは、親が本を選ぶ負担を減らせるところがよかったです。子どもの好みや段階に合わせて提案してもらえるので、親だけでは選ばなかった本にも出会えます。おすすめされた本は図書館で借りて読む形なので、購入する前に試せることも大きなメリットでした。買ってみたもののほとんど読まなかった、ということが子ども向けの本ではよくありますし、家に本が増え続けない点も、3人きょうだいの家庭ではありがたいです。
</p>

<p className="leading-8 mb-4">
気になったのは、サービスを利用していても、読書の時間を確保するのは結局家庭の役割だということです。夕方から寝るまでは、下の子たちの食事やお風呂、寝かしつけが重なって慌ただしく、上の子とゆっくり本を読む時間が取れない日もあります。おすすめされた本が毎回本人の好みに合うわけでもありません。今は、紹介された本を全部読ませようとするのではなく、本人が興味を持ったものを中心に取り入れています。
</p>

<h2
id="section-7"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
まずは30日間の無料体験で確認を
</h2>

<p className="leading-8 mb-4">
読書習慣のサービスは、続くかどうかが家庭によって大きく分かれます。わが家の結論は条件付きです。「子どもが同じ本ばかり読む」「本選びに時間をかけられない」という悩みがある家庭には、向いている仕組みだと思います。そのうえで、「読む時間を確保するのは結局家庭の役割であること」「おすすめが毎回子どもの好みに合うとは限らないこと」を許容できるなら、「あり」というのが正直な評価です。読む冊数が毎月大幅に増える、といった変化を期待しすぎないことも大切です。
</p>

<p className="leading-8 mb-4">
ヨンデミーは30日間の無料体験があり、カード登録なしでも始められるので、「図書館で本を借りて読むところまで回るか」を実際に試してから判断できます。数字の目安としては月額2,980円（税込）、1年間で35,760円。この金額と「本選びの負担が減ること」を天秤にかけて、家庭ごとに判断してみてください。
</p>

<div className="text-center my-8">
<a
href={A8_LINK}
rel="nofollow sponsored noopener"
target="_blank"
className="inline-block bg-orange-500 text-white text-lg font-extrabold px-8 py-4 rounded-3xl shadow active:scale-95 transition"
>
ヨンデミーの30日間無料体験はこちら（公式）
</a>
<p className="text-xs text-gray-400 mt-2">
※ リンク先はヨンデミー公式サイトです
</p>
</div>

<A8CampaignBanner href={A8_LINK} imgSrc={A8_IMG} pixelSrc={A8_PIXEL} alt="ヨンデミー" />

<h2
id="section-8"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
よくある質問
</h2>

<div className="space-y-4 mb-6">
<div>
<p className="font-bold">Q. ヨンデミーは何歳から始められますか？</p>
<p className="leading-7 text-gray-700">
A.
年齢の制限は設けられておらず、目安は6〜12歳です。前提は「ひらがな・カタカナを一人で読めること」で、年長で一人読みができる子から検討できます。
</p>
</div>
<div>
<p className="font-bold">Q. ヨンデミーの料金はいくらですか？</p>
<p className="leading-7 text-gray-700">
A.
月額2,980円（税込）です。最初の30日間は無料体験ができ、きょうだいで受講する場合は2人目以降が毎月1,000円引きになります（2026年12月時点の公式情報）。
</p>
</div>
<div>
<p className="font-bold">Q. 無料体験だけでも大丈夫ですか？</p>
<p className="leading-7 text-gray-700">
A.
クレジットカードを登録しなければ、30日の体験終了後に自動で利用が止まり、課金されません。試してから判断できる仕組みです。
</p>
</div>
<div>
<p className="font-bold">Q. 本はどこで用意しますか？</p>
<p className="leading-7 text-gray-700">
A.
本そのものはアプリでは読まず、AI先生におすすめされた本を図書館で借りたり、書店で用意したりして紙の本で読みます。
</p>
</div>
<div>
<p className="font-bold">Q. 幼児（4〜5歳）でも使えますか？</p>
<p className="leading-7 text-gray-700">
A.
一人でひらがな・カタカナを読めることが前提のため、読み聞かせ中心の年齢では早い場合が多いです。まずは読み聞かせで本に親しむ段階を大切にしてください。
</p>
</div>
</div>

<div className="bg-green-50 p-6 rounded-2xl border mt-10">
<h3 className="font-bold text-xl mb-3">💭 振り返ってみると</h3>

<ul className="list-disc ml-6 space-y-2">
<li>ヨンデミーは、株式会社Yondemy運営の「読書にハマるオンライン習い事」</li>
<li>対象の目安は一人で文字が読める子（目安6〜12歳）。年長〜小学生への橋渡しとして検討できる</li>
<li>料金は月額2,980円（税込）、最初の30日間は無料体験（カード登録なしでも開始可）。1年間続けた場合の目安は35,760円</li>
<li>本は図書館などで用意する形。読解問題の教材ではなく、読書習慣をつけるサービス</li>
<li>わが家の体験では選書の幅は広がったが、冊数が大幅に増えたわけではない。読む時間の確保は家庭の役割</li>
<li>「同じ本ばかり読む・選書に時間をかけられない」悩みがあり、上記の点を許容できるなら「あり」という条件付きの結論</li>
</ul>
</div>

<div className="text-xs text-gray-400 mt-4 text-right">
公開日：2026年12月6日　/　最終更新日：2026年12月8日
</div>

<ArticleNextSteps
drills={[
{
href: "/print",
label: "印刷して使う",
desc: "一人読みの前に、ひらがなのプリントで文字に親しめます。",
},
{
href: "/blog/picture-book-reading",
label: "読み聞かせのコツを読む",
desc: "「自分で読む」につながる、読み聞かせの続け方。",
},
{
href: "/5",
label: "5歳向けドリルを見る",
desc: "ジャンルを選んで、画面でも印刷でも使えます。",
},
]}
articles={[
{
slug: "picture-book-reading",
desc: "絵本の読み聞かせを無理なく続けるコツ。",
},
{
slug: "narai-shindan-guide",
desc: "習い事選びで大切にしたい考え方。",
},
{
slug: "smile-zemi-youji",
desc: "スマイルゼミ幼児コースの内容と料金（PR）。",
},
]}
/>

<AdUnit slot={IN_ARTICLE_AD_SLOT} className="my-8" />
<FavoriteButton
href="/blog/yondemy"
title="子どもが同じ本ばかり読む…読書の幅を広げるには？本選びを手伝ってくれる仕組み"
/>
<RelatedArticles currentSlug="yondemy" />
</article>
</main>
);
}
