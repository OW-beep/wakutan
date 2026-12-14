import Link from "next/link";
import RelatedArticles from "@/app/components/RelatedArticles";
import ArticleSchema from "@/app/components/ArticleSchema";
import ArticleByline from "@/app/components/ArticleByline";
import ArticleToc from "@/app/components/ArticleToc";
import ArticleNextSteps from "@/app/components/ArticleNextSteps";
import ArticleSummary from "@/app/components/ArticleSummary";
import FavoriteButton from "@/app/components/FavoriteButton";
import AdUnit from "@/app/components/AdUnit";
import { IN_ARTICLE_AD_SLOT } from "@/app/data/adSlots";
import { searchRakutenItems } from "@/lib/rakuten";
import RakutenProducts from "@/app/components/RakutenProducts";

export const metadata = {
  title: "5歳でひらがなが読めない・書けないときの目安と関わり方",
  description:
    "5歳でひらがなが読めない・書けないと不安な方へ。「読めない」と「書けない」を分けて考える目安と、遊びの中で無理なく文字に触れる関わり方を紹介します。「読めるのに書けない」場合の進め方も案内しています。",
  alternates: {
    canonical: "/blog/hiragana-worry-5year",
  },
};

export default async function Page() {
  const products = await searchRakutenItems("ひらがな 練習 ドリル", 3);

  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 to-white p-6">
      <ArticleSchema
        title="5歳でひらがなが読めない・書けないときの目安と関わり方"
        description="5歳でひらがなが読めない・書けないと不安な方へ。「読めない」と「書けない」を分けて考える目安と、遊びの中で無理なく文字に触れる関わり方を紹介します。「読めるのに書けない」場合の進め方も案内しています。"
        slug="hiragana-worry-5year"
        datePublished="2026-06-01"
        dateModified="2026-12-08"
      />


      <article className="max-w-4xl mx-auto">

        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-8 rounded-3xl shadow-md mb-8">

          <div className="text-5xl mb-3">🔤</div>

          <h1 className="text-4xl font-extrabold text-orange-700 mb-3">
            5歳でひらがなが読めない・書けないときの目安と関わり方
          </h1>

          <p className="text-lg text-gray-700">
            無理強いせず、自然に興味を持たせるステップ
          </p>

        </div>

    <ArticleByline dateModified="2026-12-08" />

    <ArticleSummary
      worry="5歳でひらがなが書けない・読めないので、焦っています。"
      answer="5歳でひらがなが完璧である必要はありません。「読めない」と「書けない」は分けて考えて、まず「読む」から、遊びの中で自然に文字に触れる機会を増やしましょう。他の子と比べず、その子のペースを大切にしてください。"
      steps={["「読む」と「書く」を分けて考える", "まずは「読む」から始める", "遊びの中で、文字に触れる機会を増やす", "他の子と比べず、その子のペースを大切にする"]}
    />

    <ArticleToc
      items={[{"id": "section-1", "text": "焦る前に知っておきたいこと"}, {"id": "section-2", "text": "「読めない」と「書けない」は分けて考える"}, {"id": "section-3", "text": "まずは「読む」から始める"}, {"id": "section-4", "text": "遊びの中でひらがなに触れる"}, {"id": "section-5", "text": "調査からわかること：ひらがなの読み書きの個人差"}, {"id": "section-6", "text": "比べすぎないことが一番大切"}, {"id": "section-7", "text": "気になることが続くときは"}, {"id": "section-8", "text": "よく聞かれること"}]}
    />

        <p className="text-lg leading-8 mb-6">
          周りの子がひらがなを読めるようになってくると、「うちの子はまだ…」と不安になる方も多いのではないでしょうか。
        </p>

        <p className="text-lg leading-8 mb-6">
          しかし、ひらがなの習得スピードには個人差が大きく、5歳で読み書きが完璧である必要はありません。
        </p>

        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5 my-6">
          <p className="leading-7">
            📌 <span className="font-bold">「読めるのに、書けない」</span>が気になる方は、書くことに絞った記事も用意しています。理由と、なぞり書きからの進め方は
            <Link href="/blog/hiragana-kakenai-5year" className="text-orange-600 font-bold hover:underline">5歳・年長でひらがなが書けない理由と練習の進め方</Link>
            をご覧ください。この記事では、まず「読めない・書けない」を分けて考える目安を整理します。
          </p>
        </div>

        <h2 id="section-1" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          焦る前に知っておきたいこと
        </h2>

        <p className="leading-8 mb-4">
          ひらがなの読み書きは、小学校入学後も授業の中で丁寧に学んでいきます。5歳の時点で完璧である必要はありません。
        </p>

        <p className="leading-8 mb-4">
          大切なのは「文字は楽しいもの」という気持ちを育てることです。
        </p>

        <h2 id="section-2" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          「読めない」と「書けない」は分けて考える
        </h2>

        <p className="leading-8 mb-4">
          ひとくちに「ひらがなができない」と言っても、「読めない」のか「書けない」のかで、状況は少し違います。
        </p>

        <p className="leading-8 mb-4">
          <span className="font-bold">5歳でひらがなが読めない場合</span>は、文字と音がまだ結びついていないことが多く、読み聞かせや文字探し遊びなど「読む」経験を増やすことが近道です。
        </p>

        <p className="leading-8 mb-4">
          <span className="font-bold">5歳でひらがなが書けない場合</span>は、読むことはできても、手先の動き（運筆）がまだ追いついていないケースがよくあります。いきなり文字を書かせるより、線をなぞる・点を結ぶといった運筆の練習から始めると、負担なく進められます。「書けない」理由と進め方を詳しく知りたい方は、
          <Link href="/blog/hiragana-kakenai-5year" className="text-orange-600 font-bold hover:underline">5歳・年長でひらがなが書けない理由と練習の進め方</Link>
          も参考にしてください。
        </p>

        <p className="leading-8 mb-4">
          どちらも5歳の時点でできていないこと自体は珍しくなく、順番として「読む→書く」の順で身についていくのが自然な流れです。
        </p>

        <h2 id="section-3" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          まずは「読む」から始める
        </h2>

        <p className="leading-8 mb-4">
          書くことより先に、読むことから始めるのが自然な流れです。絵本の読み聞かせで、指で文字をなぞりながら読んであげましょう。
        </p>

        <p className="leading-8 mb-4">
          自分の名前など、身近で興味を持ちやすい文字から始めるのもおすすめです。
        </p>

        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-xl my-6">
          <p className="font-bold mb-2">
            💡 ポイント
          </p>
          <p>
            「読める」を先に育てると、「書きたい」という気持ちが自然と出てきやすくなります。
          </p>
        </div>

        <h2 id="section-4" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          遊びの中でひらがなに触れる
        </h2>

        <p className="leading-8 mb-4">
          カルタやしりとりなど、遊びの中で文字に触れる機会を増やすと、プレッシャーなく取り組めます。
        </p>

        <p className="leading-8 mb-4">
          わくたんのひらがなドリルも、なかま分けの要素を取り入れ、遊び感覚で取り組める内容にしています。
          運筆の練習がしたい場合は、
          <Link href="/blog/dot-to-dot-benefits" className="text-orange-600 font-bold hover:underline">点つなぎの効果</Link>
          についての記事もあわせてご覧ください。
        </p>

        <h2 id="section-5" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          調査からわかること：ひらがなの読み書きの個人差
        </h2>

        <p className="leading-8 mb-4">
          「年長なのにまだ読めない…」と心配になったときのために、幼児のひらがなの習得を調べた調査を紹介します。数字は、論文に書かれている範囲のものだけです。
        </p>

        <div className="bg-amber-50 border border-amber-300 rounded-2xl p-5 my-6">
          <p className="font-bold text-lg mb-1">📚 4〜6歳のひらがな音読の調査（東京学芸大学紀要 2015）</p>
          <p className="text-sm text-gray-600 mb-3">
            出典：歌代ら（2015）「健常幼児のひらがな獲得に関する研究」東京学芸大学紀要 総合教育科学系Ⅱ 第66集
          </p>
          <ul className="list-disc ml-6 space-y-1 leading-7 mb-3">
            <li>ひらがなの音読の結果から、「1文字も読めない（A水準）」から「1文字の音読と特殊音節の音読がすべてできる（H水準）」までの水準に分けて、幼児の習得状況を調べています。</li>
            <li>1文字も読めないA水準は、4歳児2名（3.3%）だけでした。多くの子どもが4歳の時点で、ひらがなを読み始めていました。</li>
            <li>年齢が上がるにつれて高い水準の子が増え、6歳児では、ほとんどの子が1文字ずつならほぼすべてのひらがなを音読できました。</li>
            <li>4歳児は、A水準からH水準まで幅広く分布していて、個人差が大きいと述べられています。著者らは、子どもの興味・関心、保護者の教育への関心、園や生活環境など、さまざまな要因が関連していると推測しています。</li>
            <li>清音や濁音・半濁音に比べて、特殊音節（「きゃ」「っ」など）の習得は難しい傾向があると、著者らは述べています。</li>
          </ul>
          <p className="font-bold mb-1">この調査の見かた</p>
          <ul className="list-disc ml-6 space-y-1 leading-7">
            <li>一部の幼児を対象にした調査で、すべての子どもに当てはまる基準を示すものではありません。（対象の詳しい内容は、元の論文でご確認ください。）</li>
            <li>調べているのは「読み」です。「書き」の習得は、読みと同じ速さで進むとは限りません。</li>
          </ul>
        </div>

        <p className="leading-8 mb-4">
          また、国立国語研究所（1972）の調査は、仮名を21〜59字読める幼児は単語を読んで理解し始め、60〜71字読める幼児は、自分で、あるいは保護者の助けを借りて、絵本や簡単な文章の本を読むとしています（宮本直美の紀要論文による紹介）。
        </p>

        <p className="leading-8 mb-4">
          書くときの「左右が反対の文字（鏡文字）」についても、同じ国立国語研究所（1972）の調査で、幼児の書き誤りの中で最も多く、全誤りの27.4%を占めたと紹介されています（愛媛大学教育学部紀要 1992）。鏡文字は、文字の全体の枠組みをとらえて書けるようになる4〜6歳ごろに出やすいとされています。左右が反対の文字が出ても、珍しいことではありません。
        </p>

        <h2 id="section-6" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          比べすぎないことが一番大切
        </h2>

        <p className="leading-8 mb-4">
          周りの子と比べてしまうのは自然なことですが、習得のペースは本当に一人ひとり違います。
        </p>

        <p className="leading-8 mb-4">
          「昨日より少しできるようになったね」と、その子自身の成長に目を向けてあげましょう。
        </p>

        <h2 id="section-7" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          気になることが続くときは
        </h2>

        <p className="leading-8 mb-4">
          多くの場合は個人差の範囲内ですが、「文字と音がなかなか結びつかない」「読み書き以外でも気になる様子が続く」といった状態が長く続く場合は、自己判断で抱え込まず、園の先生や自治体の発達相談窓口などに相談してみるのも一つの選択肢です。
        </p>

        <p className="leading-8 mb-4">
          専門的な視点からアドバイスをもらうことで、家庭での関わり方のヒントが見つかることもあります。
        </p>

        <h2 id="section-8" className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl">
          よく聞かれること
        </h2>

        <div className="space-y-4 mb-6">
          <div>
            <p className="font-bold">Q. 5歳でひらがなが書けるのが普通ですか？</p>
            <p className="leading-7 text-gray-700">A. 「全て書ける」状態が普通というわけではありません。上で紹介した調査でも、4歳児ではひらがなの習得状況に大きな個人差がありました。読める・書けるの習得スピードは一人ひとり違うので、まずはお子さん自身の変化を見てあげてください。気になる状態が続くときは、園の先生などに相談してみましょう。</p>
          </div>
          <div>
            <p className="font-bold">Q. 何歳までに読めるようになれば安心ですか？</p>
            <p className="leading-7 text-gray-700">A. 明確な年齢の基準はありません。多くの場合、小学校入学後の授業を通じて少しずつ読み書きが定着していきます。5歳の時点で焦る必要はありません。</p>
          </div>
          <div>
            <p className="font-bold">Q. ドリルを嫌がって全く取り組んでくれません。どうすれば？</p>
            <p className="leading-7 text-gray-700">A. 一度ドリルから離れて、絵本や好きなキャラクターの名前など、興味のある入り口から文字に触れる時間を増やしてみてください。「勉強」という形にこだわらないことが近道になることもあります。</p>
          </div>
          <div>
            <p className="font-bold">Q. 鏡文字（左右反転した文字）を書きます。心配すべき？</p>
            <p className="leading-7 text-gray-700">A. 幼児期にはよく見られる現象で、多くの場合は成長とともに自然に減っていきます。頻繁に続く場合や気になる場合は、園の先生に相談してみると安心です。</p>
          </div>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-500 p-5 rounded-2xl my-8">
          <p className="font-bold mb-2">
            🏠 わくたん運営者のわが家での工夫
          </p>
          <p className="leading-7">
            正直、「まだ読めない・書けない」と焦った時期はありました。周りと比べてしまい、「そろそろできた方がいいのでは」と思うこともありました。ただ、無理にやらせようとすると逆に嫌がるようになり、一度引きました。その代わり、絵本を一緒に読む時間を増やしたり、本人が興味を持った言葉だけを拾うようにすると、ある時期から急に読めるようになり、そこから一気に進みました。「準備が整うタイミングがある」と感じてからは、焦りすぎないようにしています。今は「全部できること」よりも「興味を持ち続けること」を大事にしています。
          </p>
        </div>

        <div className="bg-green-50 p-6 rounded-2xl border mt-10">

          <h3 className="font-bold text-xl mb-3">
            💭 振り返ってみると
          </h3>

          <ul className="list-disc ml-6 space-y-2">
            <li>5歳でひらがなが完璧である必要はない</li>
            <li>「読む」から始めるのが自然なステップ</li>
            <li>遊びの中で自然に文字に触れる機会を増やす</li>
            <li>他の子と比べず、その子のペースを大切に</li>
          </ul>

        </div>

        <div className="text-xs text-gray-400 mt-4 text-right">
          公開日：2026年6月1日　/　最終更新日：2026年12月8日
        </div>

                <ArticleNextSteps
          drills={[{"href": "/5/hiragana", "label": "5歳向けひらがなを見る", "desc": "読みの力を育てる問題を、毎日更新しています。"}, {"href": "/4/hiragana", "label": "4歳向けひらがな", "desc": "もっとやさしい問題に戻りたいときに。"}, {"href": "/print", "label": "印刷して使う", "desc": "今日のドリルを印刷して、机で取り組めます。"}]}
          articles={[{"slug": "hiragana-kakenai-5year", "desc": "読めるのに書けない理由と、なぞり書きからの進め方。"}, {"slug": "4year-hiragana", "desc": "4歳ではじめてのひらがな。どこから始める？"}, {"slug": "katakana-start", "desc": "カタカナはいつから？一緒に読むところから。"}, {"slug": "when-start-hiragana", "desc": "ひらがなは何歳から？無理なく始めるタイミング。"}, {"slug": "kodomo-hikaku-tebanasu", "desc": "周りの子が気になるときの、3つの視点。"}]}
        />

        <RakutenProducts items={products} />
        <div className="bg-white rounded-2xl p-5 text-sm text-gray-700 my-8">
          <p className="font-bold mb-1">参考資料</p>
          <ul className="list-disc ml-6 space-y-1 break-all">
            <li>
              歌代ら（2015）「健常幼児のひらがな獲得に関する研究」東京学芸大学紀要 総合教育科学系Ⅱ 第66集：
              <a className="text-blue-600 underline ml-1" href="https://u-gakugei.repo.nii.ac.jp/record/32478/files/18804306_66_55.pdf" target="_blank" rel="noopener noreferrer">
                https://u-gakugei.repo.nii.ac.jp/record/32478/files/18804306_66_55.pdf
              </a>
            </li>
            <li>
              国立国語研究所（1972）の調査の紹介（宮本直美 紀要論文）：
              <a className="text-blue-600 underline ml-1" href="https://jonan.repo.nii.ac.jp/record/1001/files/%E7%B4%80%E8%A6%81%E7%AC%AC15%E5%8F%B7_02_%E5%AE%AE%E6%9C%AC%E7%9B%B4%E7%BE%8E.pdf" target="_blank" rel="noopener noreferrer">
                リポジトリで読む
              </a>
            </li>
            <li>
              愛媛大学教育学部紀要 39(1)（1992）の鏡映文字に関する記述：
              <a className="text-blue-600 underline ml-1" href="https://ehime-u.repo.nii.ac.jp/record/1733/files/AN00024764_1992_39_1-103.pdf" target="_blank" rel="noopener noreferrer">
                https://ehime-u.repo.nii.ac.jp/record/1733/files/AN00024764_1992_39_1-103.pdf
              </a>
            </li>
          </ul>
        </div>

        <AdUnit slot={IN_ARTICLE_AD_SLOT} className="my-8" />
        <FavoriteButton href="/blog/hiragana-worry-5year" title="5歳でひらがなが読めない・書けないときの目安と関わり方" />
        <RelatedArticles currentSlug="hiragana-worry-5year" />

      </article>

    </main>
  );
}
