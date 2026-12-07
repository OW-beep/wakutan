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
  title: "ブックホームとは？読み聞かせの記録が続く、家族の本棚アプリを紹介",
  description:
    "姉妹サイト「ブックホーム」は、絵本のバーコード登録と読み聞かせ記録ができる無料の家族向け本棚アプリ。ログイン後の実際の画面（本棚・バーコードスキャン・読み聞かせ記録・統計）とあわせて、できることや始め方、わくたんとの使い分けを紹介します。",
  alternates: {
    canonical: "/blog/bookhome",
  },
};

const BOOKHOME_URL = "https://www.bookhome.jp";

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 to-white p-6">
      <ArticleSchema
        title="ブックホームとは？読み聞かせの記録が続く、家族の本棚アプリを紹介｜わくたん"
        description="姉妹サイト「ブックホーム」は、絵本のバーコード登録と読み聞かせ記録ができる無料の家族向け本棚アプリ。ログイン後の実際の画面（本棚・バーコードスキャン・読み聞かせ記録・統計）とあわせて、できることや始め方、わくたんとの使い分けを紹介します。"
        slug="bookhome"
        datePublished="2026-12-07"
        dateModified="2026-12-07"
      />

      <article className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-8 rounded-3xl shadow-md mb-8">
          <div className="text-5xl mb-3">📚</div>

          <h1 className="text-4xl font-extrabold text-orange-700 mb-3">
            ブックホームとは？読み聞かせの記録が続く、家族の本棚アプリを紹介
          </h1>

          <p className="text-lg text-gray-700">
            わくたんの姉妹サイト「ブックホーム」を、実際の画面とあわせて紹介します
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 text-sm leading-6 text-gray-700">
          この記事は、わくたんと同じ運営者が作っている姉妹サービス「ブックホーム」の紹介です。外部サービスの広告ではなく、運営者自身のサービスを正直に紹介しています。
        </div>

        <ArticleByline dateModified="2026-12-07" />

        <ArticleSummary
          worry="読み聞かせの記録をつけたいけれど、ノートやメモアプリでは続かなくて……。気づけば同じ絵本を図書館でまた借りてしまうこともあります。"
          answer="ブックホームは、家族みんなの本棚を一か所にまとめられる無料の本棚アプリです。絵本のバーコードを読み取るだけで登録でき、読んだ日や読んだ人の記録、図書館の返却日の管理までまとめて残せます。"
          steps={[
            "ブックホームでできることを画面で確認する",
            "バーコード登録・読み聞かせ記録・返却日管理の仕組みを知る",
            "わくたん（ドリル・ゲーム）との使い分けを考える",
            "気になったら無料ではじめてみる",
          ]}
        />

        <ArticleToc
          items={[
            { id: "section-1", text: "ブックホームとは？どんなアプリ？" },
            { id: "section-2", text: "画面で見るブックホーム" },
            { id: "section-3", text: "ブックホームでできること" },
            { id: "section-4", text: "わくたんとの使い分け" },
            { id: "section-5", text: "料金と始め方" },
            { id: "section-6", text: "よくある質問" },
          ]}
        />

        <p className="text-lg leading-8 mb-6">
          「この絵本、前にも借りた気がする」「読み聞かせ、最近どれくらい読んだっけ」——絵本のある家庭では、よくある小さな困りごとです。わくたんの姉妹サイト「ブックホーム」は、そんな本まわりの記録をまとめるための家族向け本棚アプリです。この記事では、実際の画面を見ながら、できることと始め方を紹介します。
        </p>

        <h2
          id="section-1"
          className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
        >
          ブックホームとは？どんなアプリ？
        </h2>

        <p className="leading-8 mb-4">
          ブックホームは、「家族みんなの本棚を、思い出と一緒に育てよう」がコンセプトの無料アプリです。家の本も、図書館で借りた本も、1つの本棚にまとめて記録できます。家族みんなで使うことも、子ども専用の本棚として使うこともできます。
        </p>

        <p className="leading-8 mb-4">
          わくたんが「ドリルやゲームで学ぶ」場所だとすれば、ブックホームは「読んだ本を残す」場所。どちらも同じ運営者が、子育て中の家庭のために作っています。
        </p>

        <h2
          id="section-2"
          className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
        >
          画面で見るブックホーム
        </h2>

        <p className="leading-8 mb-4">
          まずは、ログイン後の本棚画面です。登録した本は、こんなふうに背表紙が並んでいきます（テスト用のアカウントに、定番の絵本を登録した実際の画面です）。
        </p>

        <figure className="my-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/blog/bookhome/bookhome-top.png"
            alt="ブックホームの本棚画面。登録した絵本の背表紙が並び、蔵書数や読んだ回数が表示されている"
            className="w-full max-w-md mx-auto rounded-2xl border shadow-sm"
          />
          <figcaption className="text-center text-sm text-gray-500 mt-2">
            ログイン後の本棚画面（実際の画面です）
          </figcaption>
        </figure>

        <p className="leading-8 mb-4">
          本の登録は、裏表紙のバーコードをカメラで映すだけ。タイトルや著者を自動で読み取ってくれます。
        </p>

        <figure className="my-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/blog/bookhome/bookhome-scan.png"
            alt="ブックホームのバーコードスキャン画面。カメラで本のバーコードを読み取っている"
            className="w-full max-w-md mx-auto rounded-2xl border shadow-sm"
          />
          <figcaption className="text-center text-sm text-gray-500 mt-2">
            バーコードスキャンの画面（実際の画面です）
          </figcaption>
        </figure>

        <p className="leading-8 mb-4">
          本を開くと、その本のページから読み聞かせの記録をつけられます。「一人読み」か「読み聞かせ」か、読んだ日も選べます。図書館で借りた本には、ここから返却日も登録できます。
        </p>

        <figure className="my-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/blog/bookhome/bookhome-record.png"
            alt="ブックホームの本の詳細画面。はらぺこあおむしのページで、読んだ回数と記録フォームが表示されている"
            className="w-full max-w-md mx-auto rounded-2xl border shadow-sm"
          />
          <figcaption className="text-center text-sm text-gray-500 mt-2">
            本のページと読み聞かせの記録（実際の画面です）
          </figcaption>
        </figure>

        <p className="leading-8 mb-4">
          読んだ記録が貯まると、蔵書の冊数や読んだ回数が統計で見られるようになります。「としょかん」が育っていく仕組みもあり、記録すること自体がちょっとした楽しみになります。
        </p>

        <figure className="my-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/blog/bookhome/bookhome-stats.png"
            alt="ブックホームの統計画面。蔵書数や読了率、今月読んだ回数、よく読まれている作者が表示される"
            className="w-full max-w-md mx-auto rounded-2xl border shadow-sm"
          />
          <figcaption className="text-center text-sm text-gray-500 mt-2">
            統計画面（実際の画面です）
          </figcaption>
        </figure>

        <h2
          id="section-3"
          className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
        >
          ブックホームでできること
        </h2>

        <div className="space-y-4 my-6">
          <div className="bg-white border rounded-2xl p-5 shadow-sm">
            <p className="font-bold mb-1">📷 バーコードでかんたん登録</p>
            <p className="leading-7 text-gray-700">
              本の裏表紙のバーコードをカメラで映すだけで、タイトル・著者・表紙を自動で取得。手入力の手間がありません。バーコードがない本は、タイトル検索でも登録できます。
            </p>
          </div>
          <div className="bg-white border rounded-2xl p-5 shadow-sm">
            <p className="font-bold mb-1">📖 読み聞かせも記録</p>
            <p className="leading-7 text-gray-700">
              一人読みか読み聞かせか、読んだ日・読んだ人まで残せます。「パパが読んだ」「ママが読んだ」も家族で共有できます。
            </p>
          </div>
          <div className="bg-white border rounded-2xl p-5 shadow-sm">
            <p className="font-bold mb-1">📚 図書館の返却日を管理</p>
            <p className="leading-7 text-gray-700">
              借りている本には返却日を設定でき、本棚の上に「あと◯日」と表示されます。返却忘れや、同じ本の借り直しを減らせます。
            </p>
          </div>
          <div className="bg-white border rounded-2xl p-5 shadow-sm">
            <p className="font-bold mb-1">💭 読みたい本リスト</p>
            <p className="leading-7 text-gray-700">
              気になる本は「読みたい本」として分けて登録できます。買う前・借りる前のリストとして使えます。
            </p>
          </div>
          <div className="bg-white border rounded-2xl p-5 shadow-sm">
            <p className="font-bold mb-1">📊 統計でふりかえり</p>
            <p className="leading-7 text-gray-700">
              読んだ冊数やジャンルの傾向、月ごとの記録をカレンダーでふりかえれます。読み聞かせの積み重ねが見えると、続ける力になります。
            </p>
          </div>
        </div>

        <h2
          id="section-4"
          className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
        >
          わくたんとの使い分け
        </h2>

        <p className="leading-8 mb-4">
          わくたんとブックホームは、役割がちがいます。わくたんは、ひらがな・かず・パズルなどのドリルと、クイズで生き物を育てるゲームで「遊びながら学ぶ」場所。ブックホームは、絵本を読んだ記録を「残して育てる」場所です。
        </p>

        <p className="leading-8 mb-4">
          たとえば、昼間はわくたんのドリルやゲームで遊んで、寝る前の読み聞かせはブックホームに記録する。そんなふうに、学びと読書をそれぞれ別の場所で支える使い分けができます。読み聞かせを続けるコツは
          <Link
            href="/blog/picture-book-reading"
            className="text-orange-600 font-bold hover:underline"
          >
            絵本の読み聞かせ、無理なく続けるコツ
          </Link>
          の記事もあわせてどうぞ。
        </p>

        <h2
          id="section-5"
          className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
        >
          料金と始め方
        </h2>

        <p className="leading-8 mb-4">
          ブックホームは、すべての機能を無料で使えます。メールアドレスでアカウント登録をすれば、登録したデータは消えずに残ります。アプリのインストールは不要で、ブラウザからそのまま使えます。
        </p>

        <div className="text-center my-8">
          <a
            href={BOOKHOME_URL}
            rel="noopener"
            target="_blank"
            className="inline-block bg-orange-500 text-white text-lg font-extrabold px-8 py-4 rounded-3xl shadow active:scale-95 transition"
          >
            ブックホームを無料ではじめる（公式）
          </a>
          <p className="text-xs text-gray-400 mt-2">
            ※ リンク先は姉妹サイト「ブックホーム」です
          </p>
        </div>

        <p className="leading-8 mb-4">
          ブックホーム側には、絵本の選び方や読み聞かせの記事もたくさんあります。「次に読む絵本」を探すときにも使えるので、本棚の登録とあわせて眺めてみてください。
        </p>

        <h2
          id="section-6"
          className="text-2xl font-bold mt-10 mb-4 bg-yellow-100 border-l-8 border-orange-400 p-3 rounded-r-xl"
        >
          よくある質問
        </h2>

        <div className="space-y-4 mb-6">
          <div>
            <p className="font-bold">Q. ブックホームは本当に無料ですか？</p>
            <p className="leading-7 text-gray-700">
              A.
              はい、すべての機能を無料で使えます。今後も基本機能は無料で提供し続ける予定です。
            </p>
          </div>
          <div>
            <p className="font-bold">Q. 図書館で借りた本も登録できますか？</p>
            <p className="leading-7 text-gray-700">
              A.
              できます。バーコード登録のほか、タイトル検索でも登録でき、借りている本には返却日を設定して管理できます。
            </p>
          </div>
          <div>
            <p className="font-bold">Q. 子どもが複数いる場合はどうなりますか？</p>
            <p className="leading-7 text-gray-700">
              A.
              家族みんなで1つの本棚にまとめて記録できます。読んだ人ごとに記録も残せるので、きょうだいそれぞれの読み聞かせも一緒に管理できます。
            </p>
          </div>
          <div>
            <p className="font-bold">Q. わくたんとブックホームは、両方使う必要がありますか？</p>
            <p className="leading-7 text-gray-700">
              A.
              必要はありません。ドリルやゲームで遊びたいときはわくたん、読んだ本の記録を残したいときはブックホーム、と目的に合わせて片方だけでも使えます。
            </p>
          </div>
        </div>

        <div className="bg-green-50 p-6 rounded-2xl border mt-10">
          <h3 className="font-bold text-xl mb-3">💭 振り返ってみると</h3>

          <ul className="list-disc ml-6 space-y-2">
            <li>ブックホームは、わくたんの姉妹サイトの無料の家族向け本棚アプリ</li>
            <li>バーコード登録・読み聞かせ記録・図書館の返却日管理・読みたい本リスト・統計がまとめて使える</li>
            <li>わくたんは「学びの遊び」、ブックホームは「読書の記録」と使い分けるのがおすすめ</li>
          </ul>
        </div>

        <div className="text-xs text-gray-400 mt-4 text-right">
          公開日：2026年12月7日　/　最終更新日：2026年12月7日
        </div>

        <ArticleNextSteps
          drills={[
            {
              href: "/game",
              label: "ゲームで遊ぶ",
              desc: "クイズに答えて、生き物を育てるゲームモード。",
            },
            {
              href: "/print",
              label: "印刷して使う",
              desc: "年齢とジャンルを選んで、オリジナルプリントを作れます。",
            },
            {
              href: "/blog/picture-book-reading",
              label: "読み聞かせのコツを読む",
              desc: "ブックホームの記録と合わせて続けたい、読み聞かせの工夫。",
            },
          ]}
          articles={[
            {
              slug: "picture-book-reading",
              desc: "絵本の読み聞かせを無理なく続けるコツ。",
            },
            {
              slug: "yondemy",
              desc: "ヨンデミーの料金・何歳からかを公式情報で紹介（PR）。",
            },
            {
              slug: "smile-zemi-youji",
              desc: "スマイルゼミ幼児コースの内容と料金（PR）。",
            },
          ]}
        />

        <AdUnit slot={IN_ARTICLE_AD_SLOT} className="my-8" />
        <FavoriteButton
          href="/blog/bookhome"
          title="ブックホームとは？読み聞かせの記録が続く、家族の本棚アプリを紹介"
        />
        <RelatedArticles currentSlug="bookhome" />
      </article>
    </main>
  );
}
