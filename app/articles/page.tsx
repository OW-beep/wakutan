import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "4〜6歳の家庭学習・知育の記事一覧",
  description:
    "4歳〜6歳の家庭学習・知育・小学校入学準備に役立つ記事の一覧です。勉強の進め方、ひらがな、遊びで育つ力、研究にもとづく解説まで。",

  alternates: {
    canonical: "/articles",
  },
};

const researchArticles = [
  {
    href: "/blog/spatial-skills-preschool",
    emoji: "🧩",
    title: "空間認識力とは？パズル・図形遊びと算数の関係",
    desc: "国際的な研究から、言えること・言えないことを整理",
  },
  {
    href: "/blog/pattern-repeating-math",
    emoji: "🍎",
    title: "くりかえしパターンは算数の土台？",
    desc: "数字がわからなくても取り組める理由を研究から解説",
  },
  {
    href: "/blog/emotion-words-keiyoushi",
    emoji: "💬",
    title: "気持ちやようすのことば（形容詞）を増やすと？",
    desc: "語彙と感情理解の研究と、家庭での声かけのコツ",
  },
  {
    href: "/blog/tracing-vs-handwriting",
    emoji: "✏️",
    title: "なぞり書きだけで大丈夫？",
    desc: "手で書く経験と文字学習の研究から考える",
  },
];

const naraiArticles = [
  {
    href: "/blog/narai-shindan-guide",
    emoji: "🧭",
    title: "習い事は何を基準に選ぶ？",
    desc: "4〜6歳の習い事選びで大切にしたい考え方",
  },
  {
    href: "/blog/child-hates-lesson",
    emoji: "🎒",
    title: "習い事を嫌がるときはやめていい？",
    desc: "原因の見分け方と、試行期間・やめる目安の決め方",
  },
  {
    href: "/blog/tomodachi-naraigoto-aseru",
    emoji: "🌱",
    title: "「友達が習い事を始めた」と焦ったときの考え方",
    desc: "始める時期の判断軸と、家庭でできること",
  },
];

const ageArticles = [
  {
    href: "/blog/how-4year-learn",
    emoji: "🧸",
    title: "4歳の学び方",
    desc: "4歳の好奇心を伸ばす家庭学習",
  },
  {
    href: "/blog/concentration-4year",
    emoji: "🎯",
    title: "4歳なのに集中できない…",
    desc: "1日5分から始める集中力の育て方",
  },
  {
    href: "/blog/how-5year-learn",
    emoji: "🚀",
    title: "5歳の学び方",
    desc: "5歳におすすめの家庭学習方法",
  },
  {
    href: "/blog/hiragana-worry-5year",
    emoji: "🔤",
    title: "5歳でひらがなが読めない…",
    desc: "「読めない・書けない」の目安と関わり方",
  },
  {
    href: "/blog/how-6year-learn",
    emoji: "🎓",
    title: "6歳の学び方",
    desc: "小学校入学前に育てたい力",
  },
  {
    href: "/blog/sansu-weak-6year",
    emoji: "🔢",
    title: "6歳で算数が苦手でも大丈夫！",
    desc: "小学校でつまずかない土台の作り方",
  },
  {
    href: "/blog/4year-drill-refusal",
    emoji: "😣",
    title: "4歳児がドリルを嫌がるときの対処法",
    desc: "この時期ならではの理由と工夫",
  },
  {
    href: "/blog/5year-number-weak",
    emoji: "🔢",
    title: "5歳で数が苦手なとき、家庭でできること",
    desc: "数の「感覚」から育てよう",
  },
  {
    href: "/blog/6year-prep-timeline",
    emoji: "🗓️",
    title: "小学校入学準備、いつ何をすればいい？",
    desc: "月ごとの目安をタイムラインで紹介",
  },
  {
    href: "/blog/skills-by-age",
    emoji: "🌱",
    title: "4歳・5歳・6歳の発達段階別 「今」伸ばしたい力",
    desc: "年齢に合わせた関わり方のヒント",
  },
];

const learningArticles = [
  {
    href: "/blog/chiiku-otoshiana",
    emoji: "🕳️",
    title: "9割の親がやりがちな知育の落とし穴3つ",
    desc: "つい怒る・比べる・結果だけ見てしまうを手放す",
  },
  {
    href: "/blog/drill-hurdle-down",
    emoji: "📝",
    title: "「1問だけでもいい」続くようになった話",
    desc: "運営者の体験談・ハードルを下げる工夫",
  },
  {
    href: "/blog/study-habit",
    emoji: "🌱",
    title: "家庭学習が続かない原因と対策",
    desc: "続かない理由と、無理なく続ける工夫",
  },
  {
    href: "/blog/5min-study",
    emoji: "⏰",
    title: "毎日5分学習の効果",
    desc: "短時間学習を続けるメリット",
  },
  {
    href: "/blog/print-learning",
    emoji: "📚",
    title: "プリント学習のメリット",
    desc: "紙で学ぶことの良さ",
  },
  {
    href: "/blog/why-drill",
    emoji: "🧠",
    title: "なぜドリル学習が効果的？",
    desc: "幼児期におすすめの理由",
  },
  {
    href: "/blog/drill-vs-print",
    emoji: "📝",
    title: "市販ドリル vs 無料プリント どっちがいい？",
    desc: "特徴を知って上手に使い分ける",
  },
  {
    href: "/blog/print-builder-guide",
    emoji: "🖨️",
    title: "オリジナルプリントの作り方",
    desc: "苦手なジャンルだけを選んで印刷ビルダーで復習",
  },
  {
    href: "/blog/tablet-vs-paper",
    emoji: "📱",
    title: "タブレット学習と紙のドリル、どう使い分ける？",
    desc: "それぞれの良さを知って使い分けよう",
  },
  {
    href: "/blog/smile-zemi-youji",
    emoji: "🎒",
    title: "紙ドリルが続かない年長さんへ。入学準備とタブレット学習の使い分け",
    desc: "タブレット通信教育の内容と料金を公式情報で紹介（PR）",
  },
  {
    href: "/blog/yondemy",
    emoji: "📚",
    title: "子どもが同じ本ばかり読む…本選びを手伝う仕組み",
    desc: "読書にハマるオンライン習い事の料金と無料体験（PR）",
  },
  {
    href: "/blog/bookhome",
    emoji: "📖",
    title: "ブックホームとは？家族の本棚アプリを紹介",
    desc: "姉妹サイトの本棚アプリを、実際の画面とあわせて紹介",
  },
  {
    href: "/blog/almost-can-do",
    emoji: "🎯",
    title: "「あと少しでできそう」を見極めるコツ",
    desc: "ちょうどいい難易度の選び方",
  },
  {
    href: "/blog/okane-oshie-kata",
    emoji: "🪙",
    title: "お金の教え方・硬貨の理解",
    desc: "見分けから「10円2枚で20円」までの進め方",
  },
  {
    href: "/blog/money-education-age",
    emoji: "💰",
    title: "子どものお金の教育は何歳から？",
    desc: "まずは「見せる」ことから始めよう",
  },
  {
    href: "/blog/allowance-timing",
    emoji: "👛",
    title: "お小遣い、いつから始める？",
    desc: "幼児期にできる準備段階",
  },
];

const japaneseArticles = [
  {
    href: "/blog/when-start-hiragana",
    emoji: "🔤",
    title: "ひらがなは何歳から？",
    desc: "始めるタイミングを解説",
  },
  {
    href: "/blog/when-start-numbers",
    emoji: "🔢",
    title: "数字は何歳から覚える？",
    desc: "数字学習の進め方",
  },
  {
    href: "/blog/suuji-gainen-itsukara",
    emoji: "🧮",
    title: "数字の概念は何歳から？",
    desc: "数と量が結びつくまでの育ち方と家でできる遊び",
  },
  {
    href: "/blog/hiragana-kagami-moji",
    emoji: "🪞",
    title: "ひらがなの鏡文字はいつまで？",
    desc: "さかさ文字の見守り方と直し方のコツ",
  },
  {
    href: "/blog/hiragana-kakenai-5year",
    emoji: "✏️",
    title: "5歳・年長でひらがなが書けない",
    desc: "読めるのに書けない理由と練習の進め方",
  },
  {
    href: "/blog/tashizan-itsukara",
    emoji: "➕",
    title: "たし算はいつから？",
    desc: "年長〜入学前の目安と家でできる遊び方",
  },
  {
    href: "/blog/kurisagari-hikizan",
    emoji: "➖",
    title: "くりさがりのひきざんの教え方",
    desc: "10のまとまりで考える手順と、嫌がる子への声かけ",
  },
  {
    href: "/blog/kuriagari-tashizan",
    emoji: "➕",
    title: "くりあがりのたしざんの教え方",
    desc: "10のまとまりで考える手順と、つまずく子への声かけ",
  },
];

const playArticles = [
  {
    href: "/blog/educational-play",
    emoji: "🧩",
    title: "幼児におすすめの知育遊び10選",
    desc: "遊びながら楽しく学ぼう",
  },
  {
    href: "/blog/toys-vs-drills",
    emoji: "⚖️",
    title: "知育玩具とドリルどっち？",
    desc: "それぞれのメリットを比較",
  },
  {
    href: "/blog/maze-benefits",
    emoji: "🌀",
    title: "迷路の効果と育つ5つの力",
    desc: "考える力・集中力アップ",
  },
  {
    href: "/blog/puzzle-benefits",
    emoji: "🧠",
    title: "パズル遊びで育つ力",
    desc: "論理的思考を育てよう",
  },
  {
    href: "/blog/shopping-play-benefits",
    emoji: "🛒",
    title: "買い物ごっこで育つ力",
    desc: "算数とコミュニケーションの練習に",
  },
  {
    href: "/blog/tsumiki-asobi-kukan",
    emoji: "🧱",
    title: "積み木遊びで育つ力と空間把握の練習",
    desc: "「見えない積み木」も数える段階の進め方",
  },
];

const parentArticles = [
  {
    href: "/blog/jiyu-asobi-gakushu-balance",
    emoji: "⚖️",
    title: "自由な遊びと決まった学習、どうバランスを取る？",
    desc: "どちらか一方に決めなくていい理由",
  },
  {
    href: "/blog/kodomo-hikaku-tebanasu",
    emoji: "🌱",
    title: "「よその子と比べてしまう」を手放す",
    desc: "成長のスピードは一人ひとりちがう",
  },
  {
    href: "/blog/akachan-gaeri",
    emoji: "🍼",
    title: "赤ちゃん返りが心配になったら",
    desc: "よくあることと知っておきたい3つのポイント",
  },
  {
    href: "/blog/berpy-baby-toys",
    emoji: "👶",
    title: "歯固め・ベビーおもちゃの選び方と出産祝い",
    desc: "下の子へのベビーおもちゃ選びを公式情報で紹介（PR）",
  },
  {
    href: "/blog/kodomo-challenge-baby",
    emoji: "🧸",
    title: "0歳・1歳の知育、何から始める？",
    desc: "月齢に合った遊びが届く仕組みを公式情報で紹介（PR）",
  },
  {
    href: "/blog/self-time-childcare",
    emoji: "🌷",
    title: "「自分の時間が全然ない」と感じたら",
    desc: "無理に時間を作る前に大切にしたい3つの視点",
  },
  {
    href: "/blog/school-preparation",
    emoji: "🎒",
    title: "小学校入学前に身につけたい力",
    desc: "入学準備で本当に大切なこと",
  },
  {
    href: "/blog/school-checklist",
    emoji: "🎒",
    title: "小学校の入学準備チェックリスト",
    desc: "学用品一覧と本当に大切な準備",
  },
  {
    href: "/blog/nencho-katei-gakushu",
    emoji: "🎒",
    title: "年長さんの家庭学習、何をすればいい？",
    desc: "1年間の進め方の目安",
  },
  {
    href: "/blog/improve-concentration",
    emoji: "🎯",
    title: "幼児の集中力を伸ばす方法",
    desc: "家庭でできるトレーニング",
  },
  {
    href: "/blog/child-hates-study",
    emoji: "😊",
    title: "子どもが勉強を嫌がるときは？",
    desc: "無理なく続けるコツ",
  },
  {
    href: "/blog/kakekoe-collection",
    emoji: "💬",
    title: "勉強嫌いにならないための声かけ集",
    desc: "「頑張れ」だけじゃない伝え方",
  },
  {
    href: "/blog/reward-for-study",
    emoji: "🏅",
    title: "幼児にごほうびは必要？",
    desc: "やる気を育てる褒め方",
  },
  {
    href: "/blog/busy-parent-5min",
    emoji: "⏰",
    title: "忙しいママ・パパ向け 1日5分ルーティン",
    desc: "無理なく続けるコツ",
  },
  {
    href: "/blog/study-mistakes",
    emoji: "🙅",
    title: "幼児の家庭学習でやってはいけないこと5つ",
    desc: "よくある失敗パターンから学ぼう",
  },
  {
    href: "/blog/morning-routine",
    emoji: "🌅",
    title: "幼児の朝の準備をスムーズにする工夫",
    desc: "バタバタの朝を少しでも穏やかに",
  },
  {
    href: "/blog/age-gap-siblings",
    emoji: "👨‍👩‍👧‍👦",
    title: "きょうだいで学年差がある場合の家庭学習",
    desc: "それぞれのペースを大切に両立する",
  },
  {
    href: "/blog/self-esteem-words",
    emoji: "🌼",
    title: "自己肯定感を育てる声かけ",
    desc: "「すごいね」だけじゃない伝え方",
  },
];

const seasonalArticles = [
  {
    href: "/blog/fuyuyasumi-sugoshikata",
    emoji: "⛄",
    title: "冬休みの過ごし方",
    desc: "予定を詰める前に「空き」を先に置く",
  },
  {
    href: "/blog/otoshidama-watashikata",
    emoji: "🧧",
    title: "お年玉の渡し方と使い方の声かけ",
    desc: "金額より先に伝えたいこと",
  },
  {
    href: "/blog/christmas-ato-omocha-katazuke",
    emoji: "🧸",
    title: "クリスマス後のおもちゃの片づけ・収納",
    desc: "置き場を子どもと一緒に決める進め方",
  },
  {
    href: "/blog/christmas-chiiku-present-erabikata",
    emoji: "🎁",
    title: "クリスマスの知育プレゼントの選び方",
    desc: "年齢別・遊びの種類別に分けて考える",
  },
  {
    href: "/blog/christmas-present-kikikata",
    emoji: "🎄",
    title: "クリスマスプレゼント、何がいい？と聞く前に",
    desc: "決まらない・高額をねだる子への声かけ",
  },
  {
    href: "/blog/kisei-idou-guzuru",
    emoji: "🚗",
    title: "年末年始の帰省・移動でぐずる前に",
    desc: "長距離移動の準備と声かけのコツ",
  },
  {
    href: "/blog/summer-study-schedule",
    emoji: "🌻",
    title: "夏休みの家庭学習スケジュール例",
    desc: "1週間の無料ドリル活用プラン",
  },
  {
    href: "/blog/rainy-day-play",
    emoji: "☔",
    title: "雨の日・室内遊びで育つ10のアイデア",
    desc: "おうちの中でも学びはたくさん",
  },
  {
    href: "/blog/outing-learning-games",
    emoji: "🛒",
    title: "お出かけ先で自然に学べる声かけ＆ゲーム",
    desc: "スーパーや公園が学びの場に",
  },
];

function ArticleSection({
  title,
  articles,
}: {
  title: string;
  articles: {
    href: string;
    emoji: string;
    title: string;
    desc: string;
  }[];
}) {
  return (
    <>
      <h2 className="text-3xl font-bold mt-12 mb-6">
        {title}
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        {articles.map((article) => (

          <Link
            key={article.href}
            href={article.href}
            className="bg-white rounded-3xl shadow p-6 hover:shadow-xl transition"
          >

            <div className="text-5xl mb-3">
              {article.emoji}
            </div>

            <h3 className="text-2xl font-bold mb-2">
              {article.title}
            </h3>

            <p className="text-gray-600">
              {article.desc}
            </p>

          </Link>

        ))}

      </div>
    </>
  );
}

export default function ArticlesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 to-orange-50">

      <section className="max-w-6xl mx-auto px-6 py-12">

        <div className="bg-gradient-to-r from-orange-200 to-yellow-200 rounded-3xl p-10 shadow-lg mb-10">

          <h1 className="text-5xl font-extrabold text-orange-700 mb-4">
            📖 記事一覧
          </h1>

          <p className="text-lg leading-8">
            家庭学習・知育・小学校入学準備に役立つ記事を、
            カテゴリごとにまとめています。
          </p>

        </div>

        <ArticleSection
          title="🧭 習い事選び"
          articles={naraiArticles}
        />

        <ArticleSection
          title="🔬 研究から学ぶ（出典つき）"
          articles={researchArticles}
        />

        <ArticleSection
          title="🧸 年齢別の学び方"
          articles={ageArticles}
        />

        <ArticleSection
          title="📚 家庭学習"
          articles={learningArticles}
        />

        <ArticleSection
          title="🔤 ひらがな・数字"
          articles={japaneseArticles}
        />

        <ArticleSection
          title="🧩 知育・遊び"
          articles={playArticles}
        />

        <ArticleSection
          title="🌻 季節・お出かけ"
          articles={seasonalArticles}
        />

        <ArticleSection
          title="👨‍👩‍👧 保護者向け"
          articles={parentArticles}
        />
        <div className="mt-16 bg-white rounded-3xl shadow p-8">

          <h2 className="text-3xl font-bold mb-4">
            🌈 わくたんについて
          </h2>

          <p className="leading-8">
            わくたん（わくわくたんけんたい）は、
            4歳〜6歳向けの無料知育ドリルサイトです。
          </p>

          <p className="leading-8 mt-4">
            算数・論理・ひらがな・パターン認識など、
            幼児期に育てたい力を楽しく学べる問題を毎日公開しています。
          </p>

          <p className="leading-8 mt-4">
            ドリルだけでなく、家庭学習・知育・小学校入学準備に役立つ記事も掲載し、
            保護者の皆さまの子育てを応援しています。
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          <Link
            href="/category/age"
            className="bg-orange-100 rounded-3xl p-8 hover:bg-orange-200 transition"
          >
            <div className="text-5xl mb-4">
              🎂
            </div>

            <h2 className="text-2xl font-bold mb-2">
              年齢別の記事を見る
            </h2>

            <p className="text-gray-700">
              4歳・5歳・6歳それぞれに合った学び方を紹介しています。
            </p>

          </Link>

          <Link
            href="/category/parent"
            className="bg-blue-100 rounded-3xl p-8 hover:bg-blue-200 transition"
          >
            <div className="text-5xl mb-4">
              👨‍👩‍👧
            </div>

            <h2 className="text-2xl font-bold mb-2">
              保護者向けの記事を見る
            </h2>

            <p className="text-gray-700">
              家庭学習・知育・入学準備など役立つ情報をまとめています。
            </p>

          </Link>

        </div>

      </section>

    </main>
  );
}