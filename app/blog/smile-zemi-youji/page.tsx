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
title: "紙ドリルが続かない年長さんへ。入学準備の進め方と、タブレット学習との使い分け",
description:
"紙のドリルが続かない年長さんの入学準備に。タブレット学習という選択肢を、代表的なスマイルゼミ幼児コースの内容・料金（税込）で確認しながら、紙との使い分けや、向いている家庭・向いていない家庭まで正直にまとめました。",
alternates: {
canonical: "/blog/smile-zemi-youji",
},
};

const A8_LINK =
"https://px.a8.net/svt/ejp?a8mat=4BGWQB+FUYTRU+2P76+6WUC1";

export default function Page() {
return (
<main className="min-h-screen bg-gradient-to-b from-yellow-50 to-white p-6">
<ArticleSchema
title="紙ドリルが続かない年長さんへ。入学準備の進め方と、タブレット学習との使い分け｜わくたん"
description="紙のドリルが続かない年長さんの入学準備に。タブレット学習という選択肢を、代表的なスマイルゼミ幼児コースの内容・料金（税込）で確認しながら、紙との使い分けや、向いている家庭・向いていない家庭まで正直にまとめました。"
slug="smile-zemi-youji"
datePublished="2026-12-02"
dateModified="2026-12-08"
/>

<article className="max-w-4xl mx-auto">
<div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-8 rounded-3xl shadow-md mb-8">
<div className="text-5xl mb-3">🎒</div>

<h1 className="text-4xl font-extrabold text-orange-700 mb-3">
紙ドリルが続かない年長さんへ。入学準備の進め方と、タブレット学習との使い分け
</h1>

<p className="text-lg text-gray-700">
紙で続かなかった子に、タブレット学習という選択肢を中立に検討します
</p>
</div>

<div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 text-sm leading-6 text-gray-700">
<span className="font-bold"></span>
この記事はプロモーションを含みます。記事内のリンクから資料請求・お申し込みがあった場合、わくたんに収益が発生することがあります。料金や内容は公式情報をもとに記載し、良い点だけでなく注意点もあわせて紹介しています。
</div>

<ArticleByline dateModified="2026-12-08" />

<ArticleSummary
worry="入学準備に紙のドリルを買ったけれど、すぐ飽きて続かない。タブレット学習も気になるけれど、うちの子に合うのか、料金も含めてよく分かりません。"
answer="続かない理由の多くは「書く負担」と「丸つけ待ち」です。タブレット学習はこの2つを仕組みで軽くする選択肢の1つ。代表的なスマイルゼミ幼児コース（専用タブレットで10分野、12か月一括払いで月あたり3,630円・税込から）を例に、紙との使い分けを整理します。"
steps={[
"紙ドリルが続かない理由を整理する",
"タブレット学習（スマイルゼミ幼児コース）の内容と料金を確認する",
"紙のドリルとの違い・使い分けを知る",
"気になったら、まず資料請求で詳しく確認する",
]}
/>

<ArticleToc
items={[
{ id: "section-1", text: "スマイルゼミとは"},
{ id: "section-2", text: "幼児コースで学べること"},
{ id: "section-3", text: "料金（税込）"},
{ id: "section-4", text: "紙のドリルとの違い・使い分け"},
{ id: "compare", text: "公文と比べると：金額と親の負担を見える化"},
{ id: "evidence", text: "研究から分かっていること：紙と画面、手書きと習慣"},
{ id: "section-5", text: "向いている家庭・向いていない家庭"},
{ id: "section-6", text: "まずは資料請求で確認を"},
{ id: "section-7", text: "よくある質問"},
]}
/>

<p className="text-lg leading-8 mb-6">
「タブレット教材って、うちの子に合うのかな？」——習い事や教材を調べ始めると、候補に挙がりやすいのがスマイルゼミです。この記事では、幼児コースの内容と料金を公式情報をもとに整理し、わくたんが大切にしている「紙のドリル」との使い分けもあわせて紹介します。
</p>

<h2
id="section-1"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
スマイルゼミとは
</h2>

<p className="leading-8 mb-4">
スマイルゼミは、株式会社ジャストシステムが運営する、タブレットで学ぶ通信教育です。幼児から高校生までコースがあり、幼児コースはプレ年少〜年長が対象です。
</p>

<p className="leading-8 mb-4">
紙の教材は使わず、専用タブレット1台で学習が完結するのが大きな特徴です。専用のペンで画面に直接「書いて」学ぶ形式で、手を画面について書けるため、小さな子でも鉛筆に近い感覚で取り組めます。
</p>

<h2
id="section-2"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
幼児コースで学べること
</h2>

<p className="leading-8 mb-4">
幼児コースでは、ひらがな・ことば・かず・えいごなど、全10分野を学べます。小学校入学に向けて幅広く触れておきたい内容が、タブレット1台にまとまっています。
</p>

<p className="leading-8 mb-4">
問題は自動で丸つけされ、その場で解説が表示されます。子どもの学力や進み具合に合わせた内容が配信される仕組みで、「次に何をさせればいいか」を親が毎回選ばなくてよい手軽さがあります。
</p>

<div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-xl my-6">
<p className="font-bold mb-2">💡 ポイント</p>
<p>
丸つけと進度の管理を教材側が担ってくれるので、共働きなどで「横について丸つけする時間」が取りにくい家庭ほど、メリットを感じやすい仕組みです。
</p>
</div>

<h2
id="section-3"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
料金（税込）
</h2>

<p className="leading-8 mb-4">
幼児コースの会費は、どの学年でも同じです（2026年12月時点の公式情報）。
</p>

<div className="overflow-x-auto my-6">
<table className="w-full text-left border-collapse bg-white rounded-2xl overflow-hidden shadow-sm">
<thead>
<tr className="bg-orange-100">
<th className="p-3 font-bold">支払い方法</th>
<th className="p-3 font-bold">月あたり（税込）</th>
</tr>
</thead>
<tbody>
<tr className="border-t">
<td className="p-3">12か月一括払い</td>
<td className="p-3 font-bold">3,630円</td>
</tr>
<tr className="border-t">
<td className="p-3">6か月一括払い</td>
<td className="p-3">3,894円</td>
</tr>
<tr className="border-t">
<td className="p-3">毎月払い</td>
<td className="p-3">4,378円</td>
</tr>
</tbody>
</table>
</div>

<p className="leading-8 mb-4">
このほかに、専用タブレット代として10,978円（税込）が別途かかります。タブレット代は初期費用として最初に意識しておきたいポイントです。最新の料金やキャンペーンは、必ず公式サイトでご確認ください。
</p>

<div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-xl my-6">
<p className="font-bold mb-2">🔢 数字で見る目安（定量）</p>
<ul className="list-disc ml-5 space-y-1.5 leading-7">
<li>初年度にかかる総額の目安（12か月一括払いの場合）：会費3,630円×12か月＝43,560円＋専用タブレット代10,978円＝<span className="font-bold">54,538円（税込）</span></li>
<li>支払い方法による差：毎月払い（4,378円）と12か月一括払い（3,630円）では、月あたり748円、1年で8,976円の差になります</li>
<li>含まれるもの：専用タブレット1台で全10分野の学習が完結し、丸つけ・解説・進度管理は教材側が行います</li>
</ul>
<p className="leading-7 mt-3">
なお、わくたんではスマイルゼミを使った体験談はありません。ここからの「定性」面は使用感ではなく、公式情報をもとにした検討ポイントとして整理します。具体的には、①丸つけや教材選びを教材側に任せられる一方で、②鉛筆で紙に書く経験は別に用意する必要があること、③幼児期の画面時間をどう考えるかは家庭で決める必要があること、の3点が判断材料になります。
</p>
</div>

<h2
id="section-4"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
紙のドリルとの違い・使い分け
</h2>

<p className="leading-8 mb-4">
わくたんは無料の紙プリントを提供しているサイトですが、タブレット教材にも良さがあります。大切なのは「どちらが上か」ではなく、得意なことの違いを知って使い分けることです。
</p>

<div className="grid sm:grid-cols-2 gap-4 my-6">
<div className="bg-sky-50 border border-sky-100 rounded-2xl p-5">
<p className="font-bold mb-2">📱 タブレット教材</p>
<p className="leading-7">
自動丸つけで親の負担が少ない、音声や動きで興味を引きやすい、幅広い分野を1台でカバーできる、という強みがあります。
</p>
</div>
<div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
<p className="font-bold mb-2">📄 紙のドリル</p>
<p className="leading-7">
鉛筆で書く経験そのものが運筆力を育てる、考えた跡が目に見えて残る、画面時間の心配がない、という強みがあります。
</p>
</div>
</div>

<p className="leading-8 mb-4">
たとえば「平日の短い時間はタブレットで幅広く、週末は紙のプリントで書く練習」という組み合わせも考えられます。詳しい使い分けは
<Link
href="/blog/tablet-vs-paper"
className="text-orange-600 font-bold hover:underline"
>
タブレット学習と紙のドリル、どう使い分ける？
</Link>
の記事でも紹介しています。
</p>

<h2
id="compare"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
公文と比べると：金額と親の負担を見える化
</h2>

<p className="leading-8 mb-4">
入学準備の選択肢として、公文式（くもん）のような習い事と迷う方も多いと思います。比べるときは、月額だけでは不十分です。お金は「月額・初期費用・教材費・交通費・印刷代」まで、時間は「学習時間だけでなく、送迎・丸つけ・印刷と準備・選ぶ時間」まで含めて見ることで、実際の負担が見えてきます。
</p>

<p className="font-bold mt-6 mb-2">💰 お金の比較（目安）</p>

<div className="overflow-x-auto my-4">
<table className="w-full text-left border-collapse bg-white rounded-2xl overflow-hidden shadow-sm text-sm">
<thead>
<tr className="bg-orange-100">
<th className="p-3 font-bold">選択肢</th>
<th className="p-3 font-bold">月額</th>
<th className="p-3 font-bold">初期費用</th>
<th className="p-3 font-bold">教材費</th>
<th className="p-3 font-bold">交通費</th>
<th className="p-3 font-bold">印刷代</th>
</tr>
</thead>
<tbody>
<tr className="border-t">
<td className="p-3 font-bold">公文式（算数・国語の2教科）</td>
<td className="p-3">月14,960〜16,060円</td>
<td className="p-3">入会金なし</td>
<td className="p-3">会費に含む</td>
<td className="p-3">週2回の送迎分（実費）</td>
<td className="p-3">なし（宿題プリントは教室から）</td>
</tr>
<tr className="border-t">
<td className="p-3 font-bold">スマイルゼミ幼児コース</td>
<td className="p-3">月3,630円（12か月一括の月換算）</td>
<td className="p-3">専用タブレット10,978円</td>
<td className="p-3">会費に含む</td>
<td className="p-3">なし</td>
<td className="p-3">なし</td>
</tr>
<tr className="border-t">
<td className="p-3 font-bold">市販の紙ドリル・無料プリント</td>
<td className="p-3">決まった月額なし</td>
<td className="p-3">なし（プリンタがない場合は本体代）</td>
<td className="p-3">市販ドリルは1冊数百円〜。無料プリントはデータ自体は0円</td>
<td className="p-3">買い物の分（実費）</td>
<td className="p-3">用紙・インク代がかかる</td>
</tr>
</tbody>
</table>
</div>

<p className="font-bold mt-6 mb-2">⏰ 時間・親の負担の比較</p>

<div className="overflow-x-auto my-4">
<table className="w-full text-left border-collapse bg-white rounded-2xl overflow-hidden shadow-sm text-sm">
<thead>
<tr className="bg-orange-100">
<th className="p-3 font-bold">選択肢</th>
<th className="p-3 font-bold">学習時間</th>
<th className="p-3 font-bold">送迎</th>
<th className="p-3 font-bold">丸つけ</th>
<th className="p-3 font-bold">印刷・準備</th>
<th className="p-3 font-bold">選ぶ時間</th>
</tr>
</thead>
<tbody>
<tr className="border-t">
<td className="p-3 font-bold">公文式（算数・国語の2教科）</td>
<td className="p-3">教室は週2回＋毎日の宿題プリント</td>
<td className="p-3">週2回</td>
<td className="p-3">教室で先生が丸つけ。家庭では宿題の見守り</td>
<td className="p-3">なし（宿題は渡される）</td>
<td className="p-3">なし（進み方は教室におまかせ）</td>
</tr>
<tr className="border-t">
<td className="p-3 font-bold">スマイルゼミ幼児コース</td>
<td className="p-3">自宅で好きなときに</td>
<td className="p-3">なし</td>
<td className="p-3">自動丸つけ</td>
<td className="p-3">なし</td>
<td className="p-3">ほぼなし（配信される）</td>
</tr>
<tr className="border-t">
<td className="p-3 font-bold">市販の紙ドリル・無料プリント</td>
<td className="p-3">自宅で好きなときに</td>
<td className="p-3">なし</td>
<td className="p-3">すべて親</td>
<td className="p-3">プリントは印刷の手間（枚数が多いと意外と時間がかかる）</td>
<td className="p-3">毎回、親が選ぶ</td>
</tr>
</tbody>
</table>
</div>

<p className="text-sm leading-6 text-gray-500 mb-4">
※ 公文式の会費は2026年4月改定の公式会費です。幼児・小学生は1教科あたり月8,030円（東京都・神奈川県）／7,480円（その他）で、税込・教材費込み、入会金はありません。英語を学ぶ場合は、専用ペン7,700円が別途かかります。交通費は距離や移動手段によって変わります。いずれも目安としてご覧ください。
</p>

<p className="leading-8 mb-4">
<span className="font-bold">「無料プリントは0円」とは言い切れない点も押さえておきたいところです。</span>
無料プリントはデータ自体は0円でも、印刷すれば用紙とインクは消費します。1枚では小さな額でも、毎日数枚、カラー印刷ともなれば積み重なります。わくたんの無料プリントも同じで、印刷にかかるコストは各ご家庭の負担になります。「タダで済ませている」と思っていても、実は少しずつお金と印刷の時間がかかっている、という見方もできます。
</p>

<p className="leading-8 mb-4">
<span className="font-bold">コスパ（金額）の見方。</span>
初年度の総額で比べると、公文式の2教科は月額×12か月で約18万〜19万円、スマイルゼミは54,538円（タブレット代込み・12か月一括払いの場合）、紙ドリル・プリントは買う冊数と印刷量次第で一番安く抑えられます。ただし金額の差は、そのまま「親の時間」と「先生の目」を買っている差でもあります。
</p>

<p className="leading-8 mb-4">
<span className="font-bold">どれかが全部勝ち、ではありません。</span>
公文式には、「教室の先生の目で見てもらえる」「週2回通うことで学習の習慣が作りやすい」「同じ形式の反復で、計算や読みの土台が身につきやすい」という、タブレット教材にはない価値があります。スマイルゼミには、送迎・丸つけ・選ぶ時間がゼロで、幅広い分野をカバーできる価値があります。紙ドリル・プリントには、金額の安さと、鉛筆で書く経験そのものがあります。「親の時間を買うか、先生の目と通う習慣を買うか、安さと書く経験を取るか」というトレードオフで見ると、家庭に合う選択肢が見えてきます。
</p>

<div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-xl my-6">
<p className="font-bold mb-2">🔁 トレードオフの整理</p>
<ul className="list-disc ml-5 space-y-1.5 leading-7">
<li><span className="font-bold">公文式</span>：得るもの＝先生の目・通うことで生まれる学習習慣・反復による土台／手放すもの＝2教科で年約18万〜19万円の金額と、週2回の送迎・毎日の宿題の見守り時間</li>
<li><span className="font-bold">スマイルゼミ</span>：得るもの＝送迎・丸つけ・選ぶ時間ゼロで、幅広い分野をカバー／手放すもの＝タブレット代と月額（初年度の目安54,538円）と、鉛筆で紙に書く経験は別に用意すること</li>
<li><span className="font-bold">市販の紙ドリル・無料プリント</span>：得るもの＝金額の安さと、鉛筆で書く経験／手放すもの＝丸つけ・選ぶ・印刷準備のすべてが親の時間になること（印刷代もゼロではない）</li>
</ul>
</div>

<p className="leading-8 mb-4">
相場感の裏づけとして、公的な調査の数字も見ておきます。ベネッセ教育総合研究所の「学校外教育活動に関する調査2017」では、幼児（3〜6歳）の学校外教育活動費は月平均6,500円と報告されています。ただし、これは家庭学習を含む活動全体の総額で、習い事の月謝だけの金額ではありません。文部科学省の「令和5年度子供の学習費調査」でも、幼稚園児の学校外活動費は年額で公立100,049円・私立157,535円とされています。いずれも幅広い活動を含む総額ですが、「学びへの支出は、月数千円から年10万円超まで家庭によって幅が大きい」という相場感の参考にはなります。
</p>

<h2
id="evidence"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
研究から分かっていること：紙と画面、手書きと習慣
</h2>

<p className="leading-8 mb-4">
ここで紹介するのは、特定の教材やサービスの効果を測った研究ではありません。紙と画面での読み、手書き、習慣づくりといった「一般的なテーマ」について、研究で分かっていることを整理したものです。タブレット学習を肯定する根拠にも、否定する根拠にも、単純には使えないものがほとんどです。
</p>

<p className="font-bold mt-6 mb-2">📖 読解では「紙がやや優位」というメタ分析がある</p>

<p className="leading-8 mb-4">
Delgado（デルガド）らのメタ分析（2018年、『Educational Research Review』掲載）は、54の研究・延べ17万人以上のデータをまとめ、同じ文章を読む場合、読解の理解度は紙の方が画面よりやや高かったと報告しています（効果量 g=-0.21。マイナスは紙の優位を表します）。ただし、対象は主に小学生以上の、読み書きができる年齢層で、幼児のタブレット学習を直接調べた研究ではありません。「だからタブレットはダメ」とも「まったく関係ない」とも言えず、紙で読む・書く経験も別に大切にしたい、という公平な読み方が妥当です。
</p>

<p className="font-bold mt-6 mb-2">✍️ 手書きとキーボードの比較は「研究が分かれている」</p>

<p className="leading-8 mb-4">
Mueller（ミュラー）と Oppenheimer（オッペンハイマー）の研究（2014年、『Psychological Science』掲載）では、大学生が講義ノートを手書きした場合、パソコンで打った場合より、概念を問う問題の成績が良い傾向がありました。一方で、Morehead（モアヘッド）らの再現研究（2019年、『Educational Psychology Review』掲載）では、その差は再現されませんでした。もともと大学生の講義ノートの研究であり、幼児の文字学習の話でもありません。「手書きが良い」という主張を見かけたら、根拠はまだ分かれている、と受け止めるのが正確です。
</p>

<p className="font-bold mt-6 mb-2">🔁 習慣が「自動化」するまでの期間には大きな幅がある</p>

<p className="leading-8 mb-4">
「続ける仕組み」を考えるときに参考になるのが、習慣形成の研究です。Lally（ラリー）らの研究（2010年、『European Journal of Social Psychology』掲載）では、大人が新しい行動を続けたとき、それが自動的にできるようになるまでの期間は平均66日でしたが、実際には18日から254日まで大きな幅がありました。また、1回休んだことが習慣の形成に大きな影響を与えた、というデータはありませんでした。つまり「何日続けば必ず習慣になる」という決まった日数はなく、休んだ日があっても立て直せる、という見方ができます。なお、これは成人の健康行動を調べた研究であり、特定のサービスの継続率や効果を示すものではありません。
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
<li>丸つけや教材選びの時間を取りにくい</li>
<li>入学準備を幅広い分野でカバーしたい</li>
<li>子どもがタブレットに興味を持っている</li>
</ul>
</div>
<div className="bg-rose-50 border border-rose-100 rounded-2xl p-5">
<p className="font-bold mb-2">△ 向いていないかもしれない家庭</p>
<ul className="list-disc ml-5 space-y-1.5 leading-7">
<li>タブレット代などの初期費用はかけたくない</li>
<li>幼児期の画面時間は最小限にしたい</li>
<li>紙に書く練習を中心に進めたい</li>
</ul>
</div>
</div>

<p className="leading-8 mb-4">
後者に当てはまる場合は、まず無料の紙プリントから始めてみるのも一つの方法です。わくたんの
<Link href="/print" className="text-orange-600 font-bold hover:underline">
印刷して使うページ
</Link>
から、今日のドリルを印刷できます。
</p>

<h2
id="section-6"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
まずは資料請求で確認を
</h2>

<p className="leading-8 mb-4">
教材は、実際に内容を見てみないと「うちの子に合うか」が分かりにくいものです。スマイルゼミは資料請求ができ、いまは資料請求の特典として「ポケモンおふろポスター」がもらえるキャンペーン中です（2026年12月24日まで。特典内容は変更される場合があります）。
</p>

<p className="leading-8 mb-4">
また、タブレットを実際に試せる、約2週間のお試し期間（全額返金保証）の案内もあります。申し込み前に、公式サイトで最新の条件を確認してみてください。
</p>

<p className="leading-8 mb-4">
まとめると、結論は条件付きです。「紙のドリルが続かない」という悩みがあり、専用タブレット代10,978円（税込）と月額の会費が続くことを許容できるなら、タブレット学習は選択肢として「あり」です。初年度の総額の目安は54,538円（税込・12か月一括払いの場合）。逆に、初期費用はかけたくない、幼児期の画面時間は最小限にしたい、という場合は、無料の紙プリントからで十分です。迷う場合は、まず資料請求と約2週間のお試しで、実際の内容と子どもの反応を確認してから判断するのがおすすめです。
</p>

<div className="text-center my-8">
<a
href={A8_LINK}
rel="nofollow sponsored noopener"
target="_blank"
className="inline-block bg-orange-500 text-white text-lg font-extrabold px-8 py-4 rounded-3xl shadow active:scale-95 transition"
>
スマイルゼミの資料請求はこちら（公式）
</a>
<p className="text-xs text-gray-400 mt-2">
※ リンク先はスマイルゼミ公式サイトです
</p>
</div>

<h2
id="section-7"
className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
>
よくある質問
</h2>

<div className="space-y-4 mb-6">
<div>
<p className="font-bold">Q. 幼児コースの対象年齢は？</p>
<p className="leading-7 text-gray-700">
A.
プレ年少〜年長が対象です。年少・年中・年長はもちろん、早めに始めたいプレ年少向けのコースもあります。
</p>
</div>
<div>
<p className="font-bold">Q. タブレットは別に買う必要がありますか？</p>
<p className="leading-7 text-gray-700">
A.
専用タブレットで学習する教材です。タブレット代10,978円（税込）が会費とは別にかかります。
</p>
</div>
<div>
<p className="font-bold">Q. 紙の教材は届きますか？</p>
<p className="leading-7 text-gray-700">
A.
基本の学習はタブレットで完結し、紙の教材が毎月届く形式ではありません。鉛筆で書く練習も並行したい場合は、無料プリントなどとの併用がおすすめです。
</p>
</div>
<div>
<p className="font-bold">Q. 合わなかったらどうすればいい？</p>
<p className="leading-7 text-gray-700">
A.
タブレットを試せる、約2週間のお試し期間（全額返金保証）の案内があります。期間や条件は変わることがあるため、申し込み前に公式サイトで最新情報をご確認ください。
</p>
</div>
</div>

<div className="bg-green-50 p-6 rounded-2xl border mt-10">
<h3 className="font-bold text-xl mb-3">💭 振り返ってみると</h3>

<ul className="list-disc ml-6 space-y-2">
<li>スマイルゼミ幼児コースは、専用タブレット1台で全10分野を学べる通信教育</li>
<li>料金は月あたり3,630円（税込・12か月一括）から、タブレット代10,978円が別途必要</li>
<li>自動丸つけで親の負担が少ない一方、紙に書く経験は別に用意したい</li>
<li>公文式と比べると、金額と親の時間の負担は小さい一方、先生の目と「通うことで生まれる習慣」は公文ならではの価値。紙ドリル・プリントは安い反面、丸つけ・選ぶ・印刷準備は親の時間になる</li>
<li>紙と画面の読み比べの研究では、紙にやや優位という報告もあるが（対象は主に小学生以上）、紙とタブレットの使い分けが大切</li>
<li>初年度総額の目安は54,538円（税込）。「紙ドリルが続かない」悩みがあり、タブレット代と月額を許容できるなら候補になる、という条件付きの結論</li>
</ul>
</div>

<h2
id="references"
className="text-xl font-bold mt-10 mb-4"
>
参考にした研究・調査
</h2>

<ul className="list-disc ml-6 space-y-2 leading-7 text-sm text-gray-600 mb-6">
<li>Delgado, P., Vargas, C., Ackerman, R., &amp; Salmerón, L. (2018). Don&apos;t throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.</li>
<li>Mueller, P. A., &amp; Oppenheimer, D. M. (2014). The pen is mightier than the keyboard: Advantages of longhand over laptop note taking. Psychological Science, 25(6), 1159–1168.</li>
<li>Morehead, K., Dunlosky, J., &amp; Rawson, K. A. (2019). How much mightier is the pen than the keyboard for note-taking? A replication and extension of Mueller and Oppenheimer (2014). Educational Psychology Review, 31, 753–780.</li>
<li>Lally, P., van Jaarsveld, C. H. M., Potts, H. W. W., &amp; Wardle, J. (2010). How are habits formed: Modelling habit formation in the real world. European Journal of Social Psychology, 40(6), 998–1009.</li>
<li>ベネッセ教育総合研究所（2017）『学校外教育活動に関する調査2017』</li>
<li>文部科学省（2024）『令和5年度子供の学習費調査』</li>
</ul>

<div className="text-xs text-gray-400 mt-4 text-right">
公開日：2026年12月2日　/　最終更新日：2026年12月8日
</div>

<ArticleNextSteps
drills={[
{
href: "/print",
label: "印刷して使う",
desc: "紙で取り組みたいときは、今日のドリルを印刷できます。",
},
{
href: "/5",
label: "5歳向けドリルを見る",
desc: "ジャンルを選んで、画面でも印刷でも使えます。",
},
{
href: "/4",
label: "4歳向けドリルを見る",
desc: "ジャンル別に、1回のプリントで終わる分量の問題を毎日更新しています。",
},
]}
articles={[
{
slug: "tablet-vs-paper",
desc: "タブレット学習と紙のドリルの使い分け方。",
},
{
slug: "drill-vs-print",
desc: "市販ドリルと無料プリントの、使い分け。",
},
{
slug: "narai-shindan-guide",
desc: "習い事選びで大切にしたい考え方。",
},
]}
/>

<AdUnit slot={IN_ARTICLE_AD_SLOT} className="my-8" />
<FavoriteButton
href="/blog/smile-zemi-youji"
title="紙ドリルが続かない年長さんへ。入学準備の進め方と、タブレット学習との使い分け"
/>
<RelatedArticles currentSlug="smile-zemi-youji" />
</article>
</main>
);
}
