/**
 * ゲームモード用クイズ生成（4〜6歳向け）。
 * 1ラウンド = 10問。ジャンルが偏らないよう、種類をシャッフルして出す。
 * すべて3択（なかまはずれのみ4択）で、大きなボタンでタップして答える形式。
 * 各問題には key があり、「今日出た問題」を記録して同じ日にかぶらないようにする。
 */

export interface GameQuestion {
  /** 問題文 */
  text: string;
  /** 絵で見せる部分（絵文字の並びなど）。なければ null */
  visual: string | null;
  choices: string[];
  /** choices の中の正解 */
  answer: string;
  /** ジャンル名（結果表示用） */
  genre: string;
  /** 問題の同一判定キー（その日のかぶり防止用） */
  key: string;
}

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** 正解の前後の数から、かぶらない選択肢を3つ作る */
function numberChoices(answer: number): string[] {
  const set = new Set<number>([answer]);
  while (set.size < 3) {
    const cand = answer + pick([-3, -2, -1, 1, 2, 3]);
    if (cand >= 0) set.add(cand);
  }
  return shuffle([...set]).map(String);
}

const COUNTABLES = ["🍎", "🍌", "🍓", "⭐", "🐶", "🐱", "🚗", "🌷", "🍬", "⚽"];

function qCount(): GameQuestion {
  const emoji = pick(COUNTABLES);
  const n = rand(2, 10);
  return {
    text: `${emoji} は ぜんぶで なんこ あるかな？`,
    visual: emoji.repeat(n),
    choices: numberChoices(n),
    answer: String(n),
    genre: "かず",
    key: `count:${emoji}:${n}`,
  };
}

function qAdd(): GameQuestion {
  const a = rand(1, 6);
  const b = rand(1, 10 - a);
  return {
    text: `${a} ＋ ${b} は いくつ？`,
    visual: `${"🍎".repeat(a)} ＋ ${"🍎".repeat(b)}`,
    choices: numberChoices(a + b),
    answer: String(a + b),
    genre: "たしざん",
    key: `add:${a}:${b}`,
  };
}

function qSub(): GameQuestion {
  const a = rand(3, 10);
  const b = rand(1, a - 1);
  return {
    text: `${a} － ${b} は いくつ？`,
    visual: `${"🍬".repeat(a)} から ${b}こ たべたら…`,
    choices: numberChoices(a - b),
    answer: String(a - b),
    genre: "ひきざん",
    key: `sub:${a}:${b}`,
  };
}

/** 3つの数から、いちばん大きい／小さいものを当てる（3択なので「どれ？」と聞く） */
function qBigger(): GameQuestion {
  const nums = new Set<number>();
  while (nums.size < 3) nums.add(rand(2, 30));
  const arr = [...nums];
  const askMax = Math.random() < 0.5;
  const answer = askMax ? Math.max(...arr) : Math.min(...arr);
  return {
    text: askMax ? "いちばん おおきいのは どれ？" : "いちばん ちいさいのは どれ？",
    visual: null,
    choices: shuffle(arr).map(String),
    answer: String(answer),
    genre: "くらべっこ",
    key: `cmp:${[...arr].sort((x, y) => x - y).join("-")}:${askMax ? "max" : "min"}`,
  };
}

const BLOCK_COLORS = ["🟥", "🟦", "🟨", "🟩"];

/** 積み木を段に積んで、全部の数を数える */
function qBlocks(): GameQuestion {
  const rowCount = rand(2, 3);
  const rows: number[] = [];
  let w = rand(3, 4);
  for (let r = 0; r < rowCount; r++) {
    rows.push(w); // rows[0] が いちばん下の段
    w = Math.max(1, w - rand(1, 2));
  }
  const total = rows.reduce((s, n) => s + n, 0);
  const visual = [...rows]
    .reverse()
    .map((n) => Array.from({ length: n }, () => pick(BLOCK_COLORS)).join(""))
    .join("\n");
  return {
    text: "つみきは ぜんぶで なんこ？",
    visual,
    choices: numberChoices(total),
    answer: String(total),
    genre: "つみき",
    key: `blocks:${rows.join("-")}`,
  };
}

const CLOCK_EMOJIS = [
  "🕛", // 12じ
  "🕐", // 1じ
  "🕑",
  "🕒",
  "🕓",
  "🕔",
  "🕕",
  "🕖",
  "🕗",
  "🕘",
  "🕙",
  "🕚", // 11じ
];

/** 時計の絵を見て「なんじ？」に答える */
function qClock(): GameQuestion {
  const hour = rand(1, 12);
  const others = new Set<number>();
  while (others.size < 2) {
    const cand = ((hour - 1 + pick([-2, -1, 1, 2]) + 12) % 12) + 1;
    if (cand !== hour) others.add(cand);
  }
  return {
    text: "いま なんじ？",
    visual: CLOCK_EMOJIS[hour % 12],
    choices: shuffle([hour, ...others]).map((h) => `${h}じ`),
    answer: `${hour}じ`,
    genre: "とけい",
    key: `clock:${hour}`,
  };
}

const FLAGS: { flag: string; country: string }[] = [
  { flag: "🇯🇵", country: "にっぽん" },
  { flag: "🇺🇸", country: "アメリカ" },
  { flag: "🇬🇧", country: "イギリス" },
  { flag: "🇫🇷", country: "フランス" },
  { flag: "🇩🇪", country: "ドイツ" },
  { flag: "🇮🇹", country: "イタリア" },
  { flag: "🇨🇦", country: "カナダ" },
  { flag: "🇦🇺", country: "オーストラリア" },
  { flag: "🇧🇷", country: "ブラジル" },
  { flag: "🇰🇷", country: "かんこく" },
  { flag: "🇨🇳", country: "ちゅうごく" },
  { flag: "🇮🇳", country: "インド" },
  { flag: "🇪🇸", country: "スペイン" },
  { flag: "🇷🇺", country: "ロシア" },
];

/** 国旗の絵を見て、どこの国かを当てる */
function qFlag(): GameQuestion {
  const f = pick(FLAGS);
  const others = shuffle(FLAGS.filter((x) => x.country !== f.country)).slice(0, 2);
  return {
    text: "これは どこの くにの はた？",
    visual: f.flag,
    choices: shuffle([f.country, ...others.map((o) => o.country)]),
    answer: f.country,
    genre: "こっき",
    key: `flag:${f.country}`,
  };
}

const WORDS: { emoji: string; word: string; first: string }[] = [
  { emoji: "🍎", word: "りんご", first: "り" },
  { emoji: "🐶", word: "いぬ", first: "い" },
  { emoji: "🐱", word: "ねこ", first: "ね" },
  { emoji: "🐰", word: "うさぎ", first: "う" },
  { emoji: "🍌", word: "バナナ", first: "バ" },
  { emoji: "🚗", word: "くるま", first: "く" },
  { emoji: "🌷", word: "チューリップ", first: "チ" },
  { emoji: "⭐", word: "ほし", first: "ほ" },
  { emoji: "🐘", word: "ぞう", first: "ぞ" },
  { emoji: "🍓", word: "いちご", first: "い" },
];

function qHiragana(): GameQuestion {
  const w = pick(WORDS);
  const others = shuffle(WORDS.filter((x) => x.first !== w.first)).slice(0, 2);
  return {
    text: `${w.emoji}「${w.word}」の さいしょの もじは どれ？`,
    visual: null,
    choices: shuffle([w.first, ...others.map((o) => o.first)]),
    answer: w.first,
    genre: "もじ",
    key: `hira:${w.word}`,
  };
}

const ODD_SETS: { items: string[]; odd: string; label: string }[] = [
  { items: ["🍎", "🍌", "🍓", "🚗"], odd: "🚗", label: "たべもの" },
  { items: ["🐶", "🐱", "🐰", "🍎"], odd: "🍎", label: "どうぶつ" },
  { items: ["🚗", "🚌", "🚃", "🐶"], odd: "🐶", label: "のりもの" },
  { items: ["🌷", "🌻", "🌹", "🐝"], odd: "🐝", label: "おはな" },
  { items: ["⚽", "🏀", "🎾", "🍔"], odd: "🍔", label: "ボール" },
];

function qOdd(): GameQuestion {
  const s = pick(ODD_SETS);
  return {
    text: `なかまはずれは どれ？`,
    visual: null,
    choices: shuffle(s.items),
    answer: s.odd,
    genre: "なかまはずれ",
    key: `odd:${s.label}`,
  };
}

function qPattern(): GameQuestion {
  const a = pick(COUNTABLES);
  let b = pick(COUNTABLES);
  if (b === a) b = "⭐";
  const seq = [a, b, a, b, a];
  return {
    text: `つぎに くるのは どれ？`,
    visual: `${seq.join(" ")} ？`,
    choices: shuffle([b, a, pick(COUNTABLES.filter((x) => x !== a && x !== b))]),
    answer: b,
    genre: "パターン",
    key: `pattern:${a}:${b}`,
  };
}

function qNextNumber(): GameQuestion {
  const start = rand(1, 15);
  return {
    text: `${start} の つぎの かずは？`,
    visual: null,
    choices: numberChoices(start + 1),
    answer: String(start + 1),
    genre: "かず",
    key: `next:${start}`,
  };
}

const GENERATORS = [
  qCount,
  qAdd,
  qSub,
  qBigger,
  qBlocks,
  qClock,
  qFlag,
  qHiragana,
  qOdd,
  qPattern,
  qNextNumber,
];

/**
 * 1ラウンド分（10問）を生成する。
 * ジャンルをシャッフルして順に出すので、1ラウンドはほぼ全ジャンルが1回ずつになる。
 * avoidKeys（今日すでに出た問題）があれば、同じ問題を避けて生成する
 * （候補が尽きたジャンルでは、くり返しを許す）。
 */
export function generateRound(avoidKeys?: Set<string>): GameQuestion[] {
  const used = new Set<string>(avoidKeys ?? []);
  const gens = shuffle([...GENERATORS]);
  const questions: GameQuestion[] = [];
  let gi = 0;
  while (questions.length < 10) {
    const gen = gens[gi % gens.length];
    gi++;
    let q = gen();
    for (let t = 0; t < 10 && used.has(q.key); t++) {
      q = gen();
    }
    used.add(q.key);
    questions.push(q);
  }
  return questions;
}
