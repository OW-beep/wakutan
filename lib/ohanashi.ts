/**
 * お話を聞いて答えるクイズ（聞き取りクイズ）のデータ。
 * お話・問題はすべてわくたんオリジナル。
 * 朗読音声は public/ohanashi/story{n}.mp3（ショート動画と同じ音声で生成）。
 */

export type OhanashiChoice = {
  emoji: string;
  label: string;
};

export type OhanashiQuestion = {
  question: string;
  choices: OhanashiChoice[];
  /** choices の中の正解のインデックス */
  answer: number;
  /** 答え合わせで見せる短い解説 */
  explanation: string;
};

export type OhanashiStory = {
  id: string;
  title: string;
  emoji: string;
  /** カードの見出し色などに使うテーマカラー（tailwindクラス） */
  theme: {
    card: string;
    button: string;
    heading: string;
  };
  /** どんなお話かの短い紹介（保護者向け） */
  intro: string;
  audioSrc: string;
  /** 音声の長さの目安表示 */
  durationLabel: string;
  /** 朗読原稿（「もじで よむ」用。音声と同じ内容） */
  text: string[];
  questions: OhanashiQuestion[];
};

export const OHANASHI_STORIES: OhanashiStory[] = [
  {
    id: "piko",
    title: "ピコの あかい てぶくろ",
    emoji: "🐧",
    theme: {
      card: "border-sky-300 bg-sky-50",
      button: "bg-sky-500",
      heading: "text-sky-700",
    },
    intro: "ペンギンのピコが、お母さんにもらった赤い手袋をなくしてしまうお話。色・数・順番を聞き取る問題です。",
    audioSrc: "/ohanashi/story1.mp3",
    durationLabel: "約1分半",
    text: [
      "むかし、雪のふる、小さな島に、ペンギンのピコが住んでいました。",
      "ある朝のこと。お母さんが、ピコに言いました。",
      "「ピコ。今日は、寒いから、この手袋をはめていきなさい。」",
      "それは、お母さんが編んでくれた、真っ赤な手袋。白い丸の模様が、3つ、ついていました。",
      "ピコは、手袋をはめて、元気に外へ飛び出しました。",
      "最初に会ったのは、アザラシのルルです。",
      "「おはよう、ピコ。その手袋、かわいいね。」",
      "「ありがとう。お母さんが、作ってくれたんだ。」",
      "2人は、いっしょに、雪だるまを作ることにしました。",
      "雪だるまの鼻は、ニンジン。目とボタンは、黒い石です。",
      "「できた！」と、2人が笑ったその時です。",
      "ピコが、そりに乗って、坂をすべりました。シューッと、速くすべって、雪の中に、ドサッと倒れてしまいました。",
      "「いたたた。大丈夫？」と、ルルが駆け寄ります。",
      "ピコは、起き上がって、びっくりしました。右手の手袋が、ないのです。",
      "「手袋が、ない！どこに、いったの？」",
      "2人は、あたりを探しました。雪だるまの後ろ。木の下。坂の上。",
      "すると、ルルが言いました。",
      "「あっ、そりの下！」",
      "見ると、赤い手袋が、そりの下に、隠れていました。",
      "ピコは、手袋をはめて、にっこり笑いました。",
      "「ルル、ありがとう。見つけてくれて、うれしいな。」",
      "その日の夕方。ピコとルルは、手をつないで、おうちへ帰りました。",
      "おしまい。",
    ],
    questions: [
      {
        question: "ピコが もらった てぶくろは、なんしょく？",
        choices: [
          { emoji: "🔴", label: "あか" },
          { emoji: "🔵", label: "あお" },
          { emoji: "🟡", label: "きいろ" },
        ],
        answer: 0,
        explanation: "お母さんが 編んでくれた、真っ赤な 手袋でした。",
      },
      {
        question: "さいしょに 会った お友だちは、だれ？",
        choices: [
          { emoji: "🦭", label: "アザラシの ルル" },
          { emoji: "🐻‍❄️", label: "シロクマ" },
          { emoji: "🐦‍⬛", label: "カラス" },
        ],
        answer: 0,
        explanation: "最初に 会ったのは、アザラシの ルルでした。",
      },
      {
        question: "ゆきだるまの 鼻は、なにで できていた？",
        choices: [
          { emoji: "🪨", label: "いし" },
          { emoji: "🥕", label: "ニンジン" },
          { emoji: "🌿", label: "えだ" },
        ],
        answer: 1,
        explanation: "鼻は ニンジン。目と ボタンが、黒い 石でした。",
      },
      {
        question: "てぶくろの 白い 丸の もようは、いくつ あった？",
        choices: [
          { emoji: "2️⃣", label: "2つ" },
          { emoji: "5️⃣", label: "5つ" },
          { emoji: "3️⃣", label: "3つ" },
        ],
        answer: 2,
        explanation: "白い 丸の 模様は、3つ ついていました。",
      },
      {
        question: "てぶくろは、どこで 見つかった？",
        choices: [
          { emoji: "🌲", label: "木の 上" },
          { emoji: "🛷", label: "そりの 下" },
          { emoji: "⛄", label: "ゆきだるまの 頭" },
        ],
        answer: 1,
        explanation: "ルルが、そりの 下に 隠れた 手袋を 見つけてくれました。",
      },
    ],
  },
  {
    id: "hari",
    title: "ハリの おつかい",
    emoji: "🦔",
    theme: {
      card: "border-amber-300 bg-amber-50",
      button: "bg-amber-500",
      heading: "text-amber-700",
    },
    intro: "ハリネズミのハリが、おばあちゃんの家へパンを届けるお話。途中の出来事や数を聞き取る問題です。",
    audioSrc: "/ohanashi/story2.mp3",
    durationLabel: "約1分半",
    text: [
      "ある秋の朝。森の中の小さな家に、ハリネズミのハリが住んでいました。",
      "お母さんが、ハリに言いました。",
      "「ハリ、おばあちゃんの家まで、このパンを届けてくれる？」",
      "かごの中には、焼きたての、さつまいもパンが、3つ。いい匂いがしました。",
      "ハリは、かごを持って、出発しました。",
      "「いってきまーす！」",
      "ところが、森の真ん中まで来た時です。ポツ、ポツ、ポツ。雨が降ってきました。",
      "ハリは、近くにあった、大きな葉っぱを見つけました。葉っぱを頭の上に乗せると、傘になりました。",
      "その時、「にゃーん」と、小さな声が聞こえました。",
      "見ると、こねこのミィが、濡れた紙袋を抱えて、困っています。",
      "「ミィ、どうしたの？」",
      "「お魚が、濡れちゃうの……。」",
      "ハリは、葉っぱの傘を、半分、ミィの方へ傾けました。",
      "「いっしょに行こう。濡れないように、ゆっくり歩こうね。」",
      "2人は、並んで歩いて、おばあちゃんの家に着きました。",
      "おばあちゃんは、笑顔で言いました。",
      "「まあ、雨の中、ありがとう。さあ、温かい麦茶をどうぞ。」",
      "パンを食べながら、3人は、雨の音を聞きました。",
      "やがて、雨が上がりました。空には、大きな虹がかかっていました。",
      "「わあ、きれい！」と、ハリとミィは、声をそろえました。",
      "帰り道。おばあちゃんは、ハリの背中の針に、赤いりんごを、1つ、そっと乗せてくれました。",
      "ハリは、りんごを落とさないように、そろそろと歩いて帰りました。",
      "おしまい。",
    ],
    questions: [
      {
        question: "ハリが とどけた パンは、なにパン？",
        choices: [
          { emoji: "🍠", label: "さつまいもパン" },
          { emoji: "🍞", label: "あんパン" },
          { emoji: "🥐", label: "クリームパン" },
        ],
        answer: 0,
        explanation: "焼きたての、さつまいもパンでした。いい 匂いが しましたね。",
      },
      {
        question: "パンは、かごに いくつ 入っていた？",
        choices: [
          { emoji: "2️⃣", label: "2つ" },
          { emoji: "3️⃣", label: "3つ" },
          { emoji: "5️⃣", label: "5つ" },
        ],
        answer: 1,
        explanation: "かごの 中には、さつまいもパンが 3つ 入っていました。",
      },
      {
        question: "雨の とき、ハリは なにを 傘に した？",
        choices: [
          { emoji: "📰", label: "新聞紙" },
          { emoji: "☂️", label: "お母さんの 傘" },
          { emoji: "🍃", label: "大きな 葉っぱ" },
        ],
        answer: 2,
        explanation: "大きな 葉っぱを、頭の 上に 乗せて、傘に しました。",
      },
      {
        question: "とちゅうで 会ったのは、だれ？",
        choices: [
          { emoji: "🐰", label: "うさぎ" },
          { emoji: "🐱", label: "こねこの ミィ" },
          { emoji: "🐿️", label: "りす" },
        ],
        answer: 1,
        explanation: "濡れた 紙袋を 抱えた、こねこの ミィに 会いました。",
      },
      {
        question: "雨が 上がった 後、空に 出たのは なに？",
        choices: [
          { emoji: "✈️", label: "飛行機" },
          { emoji: "🌙", label: "お月さま" },
          { emoji: "🌈", label: "虹" },
        ],
        answer: 2,
        explanation: "空には、大きな 虹が かかっていました。",
      },
    ],
  },
];

export function storyById(id: string): OhanashiStory | undefined {
  return OHANASHI_STORIES.find((s) => s.id === id);
}
