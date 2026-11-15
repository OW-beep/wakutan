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
  title: "寝る前の過ごし方｜3人育児で「全部やる」をやめて穏やかになった話",
  description:
    "3人きょうだいのわが家の寝る前の過ごし方を紹介。完璧な習慣にこだわらず、やることを絞って穏やかになった工夫と、上の子との時間の作り方をまとめます。",
  alternates: {
    canonical: "/blog/bedtime-routine",
  },
};

export default async function Page() {
  const products = await searchRakutenItems("寝る前 絵本 幼児", 3);

  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 to-white p-6">
      <ArticleSchema
        title="寝る前の過ごし方｜3人育児で「全部やる」をやめて穏やかになった話｜わくたん"
        description="3人きょうだいのわが家の寝る前の過ごし方を紹介。完璧な習慣にこだわらず、やることを絞って穏やかになった工夫と、上の子との時間の作り方をまとめます。"
        slug="bedtime-routine"
        datePublished="2026-11-10"
        dateModified="2026-11-10"
      />

      <article className="max-w-4xl mx-auto">

        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-8 rounded-3xl shadow-md mb-8">

          <div className="text-5xl mb-3">🌙</div>

          <h1 className="text-4xl font-extrabold text-orange-700 mb-3">
            寝る前の過ごし方｜3人育児で「全部やる」をやめて穏やかになった話
          </h1>

          <p className="text-lg text-gray-700">
            完璧な習慣より、親子で落ち着いて一日を終えること
          </p>

        </div>

    <ArticleByline dateModified="2026-11-10" />

    <ArticleSummary
      worry="寝る前の時間が、毎晩バタバタして、親子でイライラしてしまいます。"
      answer="寝る前にやることを、全部こなそうとしないのがおすすめです。歯磨きや着替えなど必要なことを優先して、絵本や片付けは、その日の状況に合わせて調整しましょう。完璧な習慣より、親子で落ち着いて一日を終えられることが大切です。"
      steps={["必要なこと（歯磨き・着替えなど）を優先し、絵本や片付けは状況に応じて調整する", "親が疲れている日は、絵本を1冊だけ、短い会話だけで終わりにする", "下の子が落ち着いたタイミングで、短い時間でも上の子と向き合う", "寝る時間が遅くなりそうな日は、無理に全部やらず、翌日に回す"]}
    />

    <ArticleToc
      items={[{"id": "section-1", "text": "わが家の、寝る前の流れ"}, {"id": "section-2", "text": "3人きょうだいで、難しいこと"}, {"id": "section-3", "text": "やめたこと・変えたこと"}, {"id": "section-4", "text": "よくある質問"}]}
    />

        <p className="leading-8 mb-4">
          寝る前の時間は、親子にとって大切な時間ですが、きょうだいがいると、思うようには進みません。わが家は、上の子5歳、下の子2歳、0歳の3人きょうだいです。この記事では、わが家の寝る前の流れと、「全部やる」をやめて、穏やかに過ごせるようになった工夫をまとめます。
        </p>

        <h2 id="section-1" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          わが家の、寝る前の流れ
        </h2>

        <p className="leading-8 mb-4">
          寝る前は、歯磨きや着替えなどを済ませて、少し落ち着いて過ごす時間をつくるようにしています。上の子は絵本を読みたがることがあり、時間に余裕があれば、一緒に読むこともあります。読み聞かせをしたあとは、少し話をしてから寝る流れです。
        </p>

        <p className="leading-8 mb-4">
          ただ、3人の寝る時間や生活リズムが完全に同じではないので、毎晩まったく同じ順番で進められるわけではありません。親も疲れている日は、絵本を1冊だけにしたり、短い会話だけで終わったりすることもあります。寝る前の時間を完璧な習慣にするより、親子ともに、落ち着いて一日を終えられることを大切にしています。
        </p>

<h2 id="section-2" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          3人きょうだいで、難しいこと
        </h2>

        <p className="leading-8 mb-4">
          一番難しいのは、3人が同じタイミングで眠くなるわけではないことです。上の子が絵本を読んでほしいと思っているときに、下の子がぐずったり、0歳の子のお世話が必要になったりすることがあります。上の子としては、親に自分だけを見てほしい時間でもあるので、途中で中断すると、不満そうにすることもあります。
        </p>

        <p className="leading-8 mb-4">
          そのため、できる日は、上の子と絵本を読む時間を少しでも確保するようにしています。下の子たちが落ち着いているタイミングを見つけたり、短い時間でも上の子の話を聞いたりしています。毎晩ゆっくり向き合うのは難しいですが、上の子が「今日はこれを読んで」と言ってきたときには、できる範囲で応えたいと思っています。
        </p>

<h2 id="section-3" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          やめたこと・変えたこと
        </h2>

        <p className="leading-8 mb-4">
          寝る前に、予定していたことを全部終わらせようとするのは、やめました。以前は、絵本も読んで、明日の準備もして、きちんと片付けてから寝るという流れにこだわっていました。でも、下の子たちの世話が重なると、予定どおりに進まず、親も子どももイライラしてしまうことがありました。
        </p>

        <p className="leading-8 mb-4">
          今は、優先することを絞っています。歯磨きや着替えなど、必要なことは済ませつつ、絵本や片付けは状況に応じて調整します。寝る時間が遅くなりそうな日は、無理に全部やらず、翌日に回すこともあります。寝る前の時間を、親子で穏やかに過ごすために、やることを増やしすぎないようにしています。
        </p>

        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-xl my-6">
          <p className="font-bold mb-2">
            📖 読み聞かせについて
          </p>
          <p>
            寝る前の読み聞かせを、無理なく続けるコツは、<Link href="/blog/picture-book-reading" className="text-orange-600 font-bold hover:underline">絵本の読み聞かせの記事</Link>でも紹介しています。
          </p>
        </div>

<h2 id="section-4" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          よくある質問
        </h2>

        <div className="space-y-4 mb-6">
          <div>
            <p className="font-bold">Q. 毎晩、同じ順番で進められません。</p>
            <p className="leading-7 text-gray-700">A. わが家でも、3人の寝る時間や生活リズムが同じではないので、毎晩まったく同じ順番で進められるわけではありません。完璧な習慣にするより、親子ともに落ち着いて一日を終えられることを大切にしています。</p>
          </div>
          <div>
            <p className="font-bold">Q. きょうだいがいて、上の子とゆっくり向き合えません。</p>
            <p className="leading-7 text-gray-700">A. わが家でも、毎晩ゆっくり向き合うのは難しいです。できる日は、下の子たちが落ち着いているタイミングを見つけたり、短い時間でも上の子の話を聞いたりしています。</p>
          </div>
          <div>
            <p className="font-bold">Q. 予定どおりに進まず、イライラしてしまいます。</p>
            <p className="leading-7 text-gray-700">A. わが家でも、以前は、全部終わらせてから寝る流れにこだわって、イライラしていました。今は、優先することを絞って、寝る時間が遅くなりそうな日は、翌日に回すこともあります。</p>
          </div>
        </div>

        <div className="bg-green-50 p-6 rounded-2xl border mt-10">
          <p className="font-bold mb-3">🌙 この記事のポイント</p>
          <ul className="list-disc ml-6 space-y-2 leading-7">
            <li>完璧な習慣より、親子で落ち着いて一日を終えられることを大切にする</li>
            <li>必要なこと（歯磨き・着替え）を優先し、絵本や片付けは状況に合わせる</li>
            <li>親が疲れている日は、絵本1冊や短い会話だけでもOK</li>
            <li>短い時間でも、上の子の話を聞く時間をつくる</li>
          </ul>
        </div>

        <div className="text-xs text-gray-400 mt-4 text-right">
          公開日：2026年11月10日　/　最終更新日：2026年11月10日
        </div>

        <ArticleNextSteps
          drills={[{"href": "/5", "label": "5歳向けドリルを見る", "desc": "寝る前ではなく、日中の余裕のある時間に、短く。"}, {"href": "/4", "label": "4歳向けドリルを見る", "desc": "ジャンル別に、1回のプリントで終わる分量の問題を毎日更新しています。"}, {"href": "/print", "label": "印刷して使う", "desc": "余裕のある日に、1枚だけ。"}]}
          articles={[{"slug": "picture-book-reading", "desc": "絵本の読み聞かせ、無理なく続けるコツ。"}, {"slug": "akachan-gaeri", "desc": "赤ちゃん返りが心配になったときに、知ってほしい3つ。"}, {"slug": "self-time-childcare", "desc": "「自分の時間がない」と感じたときの、3つの視点。"}, {"slug": "morning-routine", "desc": "朝のバタバタを減らす工夫。上の子に任せることの決め方。"}]}
        />

        <RakutenProducts items={products} title="寝る前に読みたい絵本" />
        <AdUnit slot={IN_ARTICLE_AD_SLOT} className="my-8" />
        <FavoriteButton href="/blog/bedtime-routine" title="寝る前の過ごし方｜3人育児で「全部やる」をやめて穏やかになった話" />
        <RelatedArticles currentSlug="bedtime-routine" />

      </article>

    </main>
  );
}
