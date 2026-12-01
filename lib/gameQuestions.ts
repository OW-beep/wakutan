/**
 * ゲームモード用クイズ生成（4〜6歳向け）。
 * 1ラウンド = 10問。ジャンルが偏らないよう、種類をシャッフルして出す。
 * すべて3択で、大きなボタンでタップして答える形式。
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
  };
}

function qBigger(): GameQuestion {
  const a = rand(1, 19);
  let b = rand(1, 19);
  if (b === a) b = a + 1;
  const bigger = Math.max(a, b);
  return {
    text: `おおきいのは どっち？`,
    visual: null,
    choices: shuffle([String(a), String(b), String(bigger + rand(2, 5))]),
    answer: String(bigger),
    genre: "くらべっこ",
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
  };
}

const GENERATORS = [qCount, qAdd, qSub, qBigger, qHiragana, qOdd, qPattern, qNextNumber];

/** 1ラウンド分（10問）を生成する。同じジャンルが続きすぎないようにする */
export function generateRound(): GameQuestion[] {
  const gens = shuffle([...GENERATORS]);
  const questions: GameQuestion[] = [];
  let i = 0;
  while (questions.length < 10) {
    questions.push(gens[i % gens.length]());
    i++;
  }
  return questions;
}
