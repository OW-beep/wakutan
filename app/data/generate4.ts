import type { Figure } from "./figureTypes";
import { generateKaiten, generateSentaisho, generateMikata, generateKeiyoushi } from "./figureQuestions";
import { parseMoney } from "./moneyParser";
import { CubeShape, totalCubes, describeCubes, multiRowCubeShapes } from "./cubeShapes";
import { DotFigure, dotFiguresSize2, buildDotFigurePool } from "./dotFigures";
import { generateCoinSumQuestions, generateItemSumQuestions } from "./okaneQuestions";
import { generateNumberSequenceQuestions, generateAlternatingQuestions, generateCycle3Questions } from "./ronriQuestions";
import { generateAlternatingPatternQuestions, generateTriplePatternQuestions } from "./patternQuestions";
import { generateQuantityCompareQuestions, generateSameQuantityQuestions } from "./kurabekkoQuestions";
import { generateNakamawakeQuestions, generateNakamahazureQuestions } from "./categoryQuestions";
import { generateWordChoiceQuestions } from "./hiraganaQuestions";
import { generateRiddleQuestions } from "./nazonazoQuestions";
import { generateSuiriQuestions4 } from "./suiriQuestions";
import { generateKokkiQuestions4 } from "./kokkiQuestions";

type Question = {
  figure?: Figure;
  genre: string;
  question: string;
  answer: string;
  explanation: string;
  money?: { value: number; count: number }[];
  cubes?: CubeShape;
  /** 1（やさしい）〜 数字が大きいほど むずかしい。同じ日の中で かんたん→むずかしい の じゅんに ならべるために使う */
  difficulty?: number;
  dotFigure?: DotFigure;
  suiriScene?: string;
  comparePeople?: string[];
  compareRows?: { emoji: string; count: number; counter?: string; label?: string }[];
  flagKey?: string;
  flagKeys?: string[];
};

export function generate4Questions() {

  const sansu: Question[] = [];
  const ronri: Question[] = [];
  const pattern: Question[] = [];
  const hiragana: Question[] = [];
  const nakamawake: Question[] = [];
  const kurabekko: Question[] = [];
  const nakamahazure: Question[] = [];
  const nazonazo: Question[] = [];
  const okane: Question[] = [];

  // ====================
  // さんすう（たしざん・ぶんしょうだい）
  // ====================
  const sansuTemplates = [
    (a: number, b: number) => `おかしが ${a} こあって ${b} こふえたら？`,
    (a: number, b: number) => `りんごが ${a} こと ${b} こ。あわせていくつ？`,
    (a: number, b: number) => `ちょうちょが ${a} ひきと ${b} ひき。ぜんぶでなんびき？`,
    (a: number, b: number) => `ふうせんが ${a} こと ${b} こ。あわせていくつ？`,
    (a: number, b: number) => `ほんが ${a} さつと ${b} さつ。あわせてなんさつ？`,
    (a: number, b: number) => `くるまが ${a} だいと ${b} だい。ぜんぶでなんだい？`,
  ];

  let sansuIndex = 0;
  for (let a = 1; a <= 10; a++) {
    for (let b = 1; b <= 10; b++) {
      for (const tpl of sansuTemplates) {
        sansu.push({
          genre: "さんすう",
          question: tpl(a, b),
          answer: `${a + b}`,
          explanation: `${a} と ${b} を あわせると ${a + b} だよ。`,
        });
        sansuIndex++;
      }
    }
  }

  // ====================
  // しこうパズル（じゅんばん・きまり）
  // ====================
  const ronriBase: [string, string, string][] = [
    ["【ならび】1 → 2 → 3 → □", "4", "1ずつ ふえているよ。"],
    ["【きまり】あか → あお → あか → □", "あお", "あかと あおが こうごに ならんでいるよ。"],
    ["【ならび】2 → 4 → 6 → □", "8", "2ずつ ふえているよ。"],
    ["【きまり】おおきい → ちいさい → おおきい → □", "ちいさい", "おおきいと ちいさいが こうごに ならんでいるよ。"],
    ["【じゅんばん】あさ → ひる → よる → □", "あさ", "あさ・ひる・よるの じゅんばんが くりかえすよ。"],
    ["【きまり】まる → さんかく → まる → □", "さんかく", "まると さんかくが こうごに ならんでいるよ。"],
    ["【ならび】1 → 2 → 1 → 2 → □", "1", "1と 2が こうごに ならんでいるよ。"],
    ["【きまり】たかい → ひくい → たかい → □", "ひくい", "たかいと ひくいが こうごに ならんでいるよ。"],
    ["【じゅんばん】はる → なつ → あき → □", "ふゆ", "きせつの じゅんばんが くりかえすよ。"],
    ["【きまり】あお → きいろ → あお → □", "きいろ", "あおと きいろが こうごに ならんでいるよ。"],
    ["【きまり】うえ → した → うえ → □", "した", "うえと したが こうごに ならんでいるよ。"],
    ["【ならび】3 → 6 → 9 → □", "12", "3ずつ ふえているよ。"],
    ["【きまり】おおきい こえ → ちいさい こえ → おおきい こえ → □", "ちいさい こえ", "こえの おおきさが こうごに かわるよ。"],
    ["【じゅんばん】1にち → 2にち → 3にち → □", "4にち", "1にちずつ すすんでいるよ。"],
    ["【ならび】4 → 5 → 6 → □", "7", "1ずつ ふえているよ。"],
    ["【きまり】ながい → みじかい → ながい → □", "みじかい", "ながいと みじかいが こうごに ならんでいるよ。"],
    ["【じゅんばん】1がつ → 2がつ → 3がつ → □", "4がつ", "1かげつずつ すすんでいるよ。"],
    ["【きまり】おもい → かるい → おもい → □", "かるい", "おもいと かるいが こうごに ならんでいるよ。"],
    ["【ならび】5 → 10 → 15 → □", "20", "5ずつ ふえているよ。"],
    ["【きまり】あける → しめる → あける → □", "しめる", "あけると しめるが こうごに ならんでいるよ。"],
  ];

  ronriBase.forEach(t => {
    const alreadyComplete = t[0].endsWith("？");
    ronri.push({
      genre: "ろんり",
      question: alreadyComplete ? t[0] : `${t[0]} つぎはどれかな？`,
      answer: t[1],
      explanation: t[2],
    });
  });

  const ronriStarts: number[] = [];
  for (let s = 1; s <= 25; s++) ronriStarts.push(s);
  [
    ...generateNumberSequenceQuestions(ronriStarts, [1, 2, 3, 4]),
    ...generateAlternatingQuestions(),
    ...generateCycle3Questions(),
  ].forEach(q => {
    ronri.push({
      genre: "ろんり",
      question: `${q.question} つぎはどれかな？`,
      answer: q.answer,
      explanation: q.explanation,
    });
  });

  // ====================
  // パターン
  // ====================
  const patternBase: [string, string, string][] = [
    ["○ △ ○ △ □", "○", "○と △が こうごに ならんでいるよ。"],
    ["🍎 🍇 🍎 🍇 □", "🍎", "🍎と 🍇が こうごに ならんでいるよ。"],
    ["あ い あ い □", "あ", "「あ」と「い」が こうごに ならんでいるよ。"],
    ["★ ♥ ★ ♥ □", "★", "★と ♥が こうごに ならんでいるよ。"],
    ["あか あお あか あお □", "あか", "あかと あおが こうごに ならんでいるよ。"],
    ["おお ちい おお ちい □", "おお", "おおきいと ちいさいが こうごに ならんでいるよ。"],
    ["いぬ ねこ いぬ ねこ □", "いぬ", "いぬと ねこが こうごに ならんでいるよ。"],
    ["さんかく まる さんかく まる □", "さんかく", "さんかくと まるが こうごに ならんでいるよ。"],
    ["🐶 🐱 🐶 🐱 □", "🐶", "🐶と 🐱が こうごに ならんでいるよ。"],
    ["き みどり き みどり □", "き", "きいろと みどりが こうごに ならんでいるよ。"],
    ["うえ した うえ した □", "うえ", "うえと したが こうごに ならんでいるよ。"],
    ["● ▲ ● ▲ □", "●", "●と ▲が こうごに ならんでいるよ。"],
    ["🍌 🍓 🍌 🍓 □", "🍌", "🍌と 🍓が こうごに ならんでいるよ。"],
    ["すき きらい すき きらい □", "すき", "「すき」と「きらい」が こうごに ならんでいるよ。"],
    ["おおい すくない おおい すくない □", "おおい", "「おおい」と「すくない」が こうごに ならんでいるよ。"],
    ["さかな とり さかな とり □", "さかな", "さかなと とりが こうごに ならんでいるよ。"],
    ["は な は な □", "は", "「は」と「な」が こうごに ならんでいるよ。"],
    ["🚗 🚌 🚗 🚌 □", "🚗", "🚗と 🚌が こうごに ならんでいるよ。"],
    ["みぎ ひだり みぎ ひだり □", "みぎ", "みぎと ひだりが こうごに ならんでいるよ。"],
    ["🌸 🌻 🌸 🌻 □", "🌸", "🌸と 🌻が こうごに ならんでいるよ。"],
  ];

  patternBase.forEach(t => {
    pattern.push({
      genre: "パターン",
      question: `${t[0]} つぎはどれかな？`,
      answer: t[1],
      explanation: t[2],
    });
  });

  [
    ...generateAlternatingPatternQuestions(),
    ...generateTriplePatternQuestions(),
  ].forEach(q => {
    pattern.push({
      genre: "パターン",
      question: `${q.question} つぎはどれかな？`,
      answer: q.answer,
      explanation: q.explanation,
    });
  });

  // ====================
  // ひらがな（なかま）－ たんごをきいてカテゴリをこたえる（もっともやさしいかたち）
  // ====================
  const words = [
    { w: "りんご", emoji: "🍎", choices: ["りんご", "ばなな", "ねこ"] },
    { w: "ばなな", emoji: "🍌", choices: ["みかん", "ばなな", "くるま"] },
    { w: "みかん", emoji: "🍊", choices: ["みかん", "いぬ", "ぼうし"] },
    { w: "ぶどう", emoji: "🍇", choices: ["ぞう", "ぶどう", "くつ"] },
    { w: "いぬ", emoji: "🐶", choices: ["いぬ", "でんしゃ", "りんご"] },
    { w: "ねこ", emoji: "🐱", choices: ["ばす", "ねこ", "ゆき"] },
    { w: "ぞう", emoji: "🐘", choices: ["ぞう", "えんぴつ", "みかん"] },
    { w: "きりん", emoji: "🦒", choices: ["いす", "きりん", "かさ"] },
    { w: "でんしゃ", emoji: "🚃", choices: ["でんしゃ", "ねこ", "ほし"] },
    { w: "ばす", emoji: "🚌", choices: ["ぶどう", "ばす", "ほん"] },
    { w: "くるま", emoji: "🚗", choices: ["くるま", "きりん", "くつ"] },
    { w: "じてんしゃ", emoji: "🚲", choices: ["じてんしゃ", "ばなな", "いす"] },
    { w: "えんぴつ", emoji: "✏️", choices: ["ねこ", "えんぴつ", "でんしゃ"] },
    { w: "ほん", emoji: "📖", choices: ["ほん", "くるま", "ゆき"] },
    { w: "ぼうし", emoji: "🧢", choices: ["かさ", "ぼうし", "ぞう"] },
    { w: "くつ", emoji: "👟", choices: ["くつ", "みかん", "ばす"] },
    { w: "かさ", emoji: "☂️", choices: ["じてんしゃ", "かさ", "いぬ"] },
    { w: "ゆき", emoji: "❄️", choices: ["ゆき", "ほん", "くるま"] },
    { w: "いす", emoji: "🪑", choices: ["ほし", "いす", "ばなな"] },
    { w: "ほし", emoji: "⭐", choices: ["ほし", "ぼうし", "いぬ"] },
  ];

  words.forEach(w => {
    hiragana.push({
      genre: "ことば",
      question: `${w.emoji} は どれ かな？（${w.choices.join("・")}）`,
      answer: w.w,
      explanation: `${w.emoji}は「${w.w}」だよ。`,
    });
  });

  generateWordChoiceQuestions(4800, 8).forEach(q => {
    hiragana.push({
      genre: "ことば",
      question: q.question,
      answer: q.answer,
      explanation: q.explanation,
    });
  });

  // ====================
  // なかまわけ（4つから3つのなかまをえらぶ・わかりやすいちがい）
  // ====================
  const groups: { c: string; items: string[]; a: string }[] = [
    { c: "どうぶつ", items: ["いぬ", "ねこ", "ぞう", "でんしゃ"], a: "いぬ ねこ ぞう" },
    { c: "のりもの", items: ["ばす", "でんしゃ", "くるま", "りんご"], a: "ばす でんしゃ くるま" },
    { c: "くだもの", items: ["りんご", "ばなな", "みかん", "いす"], a: "りんご ばなな みかん" },
    { c: "がっこうのもの", items: ["えんぴつ", "ノート", "けしごむ", "ぞう"], a: "えんぴつ ノート けしごむ" },
    { c: "いろ", items: ["あか", "あお", "きいろ", "ばす"], a: "あか あお きいろ" },
    { c: "きるもの", items: ["ぼうし", "くつした", "てぶくろ", "つくえ"], a: "ぼうし くつした てぶくろ" },
    { c: "てんき", items: ["あめ", "ゆき", "はれ", "いぬ"], a: "あめ ゆき はれ" },
    { c: "かぐ", items: ["いす", "つくえ", "べっど", "ねこ"], a: "いす つくえ べっど" },
    { c: "むし", items: ["ちょうちょ", "ありんこ", "せみ", "でんしゃ"], a: "ちょうちょ ありんこ せみ" },
    { c: "やさい", items: ["にんじん", "とまと", "きゅうり", "いぬ"], a: "にんじん とまと きゅうり" },
    { c: "きせつ", items: ["はる", "なつ", "あき", "ばす"], a: "はる なつ あき" },
    { c: "そらのもの", items: ["たいよう", "つき", "ほし", "つくえ"], a: "たいよう つき ほし" },
    { c: "からだ", items: ["て", "あし", "め", "いす"], a: "て あし め" },
    { c: "おと", items: ["わんわん", "にゃーにゃー", "もーもー", "ばす"], a: "わんわん にゃーにゃー もーもー" },
    { c: "がっき", items: ["たいこ", "ぴあの", "らっぱ", "いぬ"], a: "たいこ ぴあの らっぱ" },
    { c: "おうちのもの", items: ["まど", "どあ", "かぎ", "ぞう"], a: "まど どあ かぎ" },
    { c: "みずのいきもの", items: ["さかな", "たこ", "かに", "とり"], a: "さかな たこ かに" },
    { c: "とりもの", items: ["すずめ", "からす", "はと", "ねこ"], a: "すずめ からす はと" },
    { c: "あじ", items: ["あまい", "しょっぱい", "すっぱい", "つくえ"], a: "あまい しょっぱい すっぱい" },
    { c: "はな", items: ["さくら", "ちゅーりっぷ", "ひまわり", "ばす"], a: "さくら ちゅーりっぷ ひまわり" },
  ];

  groups.forEach(g => {
    nakamawake.push({
      genre: "なかまわけ",
      question: `【${g.c}】${g.items.join("・")} どれがなかまかな？`,
      answer: g.a,
      explanation: `${g.c}の なかまは 「${g.a}」だよ。`,
    });
  });

  generateNakamawakeQuestions(4600, 10).forEach(q => {
    nakamawake.push({
      genre: "なかまわけ",
      question: q.question,
      answer: q.answer,
      explanation: q.explanation,
    });
  });

  // ====================
  // くらべっこ（おおい・すくない／おおきい・ちいさい）
  // ====================
  type KurabekkoRow = { emoji: string; count: number; counter?: string; label?: string };
  const kurabekkoBase: [string, string, string, KurabekkoRow[]?][] = [
    ["🍎りんご 3こ と 🍊みかん 5こ、どちらが おおい？", "みかん", "3こより 5この ほうが おおいよ。",
      [{ emoji: "🍎", count: 3, label: "りんご" }, { emoji: "🍊", count: 5, label: "みかん" }]],
    ["🐘ぞう と 🐭ねずみ、どちらが おおきい？", "ぞう", "ぞうの ほうが からだが おおきいよ。"],
    ["🎈ふうせん 2こ と 🎈ふうせん 6こ、どちらが おおい？", "6こ", "2こより 6この ほうが おおいよ。",
      [{ emoji: "🎈", count: 2, label: "ふうせん" }, { emoji: "🎈", count: 6, label: "ふうせん" }]],
    ["🐜あり と 🦒きりん、どちらが ちいさい？", "あり", "ありの ほうが からだが ちいさいよ。"],
    ["🍭あめ 4こ と 🍭あめ 1こ、どちらが すくない？", "1こ", "1この ほうが 4こより すくないよ。",
      [{ emoji: "🍭", count: 4, label: "あめ" }, { emoji: "🍭", count: 1, label: "あめ" }]],
    ["🚗くるま と 🚲じてんしゃ、どちらが おおきい？", "くるま", "くるまの ほうが じてんしゃより おおきいよ。"],
    ["🍩ドーナツ 7こ と 🍩ドーナツ 2こ、どちらが おおい？", "7こ", "2こより 7この ほうが おおいよ。",
      [{ emoji: "🍩", count: 7, label: "ドーナツ" }, { emoji: "🍩", count: 2, label: "ドーナツ" }]],
    ["🐢かめ と 🐇うさぎ、どちらが あるくのが はやい？", "うさぎ", "うさぎの ほうが はやく はしれるよ。"],
    ["✏️えんぴつ と ☂️かさ、どちらが ながい？", "かさ", "かさの ほうが えんぴつより ながいよ。"],
    ["🍬あめ 3こ と 🍬あめ 3こ、どちらが おおい？", "おなじ", "どちらも 3こで おなじ かずだよ。",
      [{ emoji: "🍬", count: 3, label: "あめ" }, { emoji: "🍬", count: 3, label: "あめ" }]],
    ["🐋くじら と 🐟さかな、どちらが おおきい？", "くじら", "くじらの ほうが さかなより おおきいよ。"],
    ["📚ほん 8さつ と 📚ほん 3さつ、どちらが すくない？", "3さつ", "3さつの ほうが 8さつより すくないよ。",
      [{ emoji: "📚", count: 8, counter: "さつ", label: "ほん" }, { emoji: "📚", count: 3, counter: "さつ", label: "ほん" }]],
    ["🌳おおきいき と 🌱ちいさいめ、どちらが たかい？", "おおきいき", "おおきいきの ほうが たかいよ。"],
    ["🍫チョコ 5こ と 🍫チョコ 9こ、どちらが おおい？", "9こ", "5こより 9この ほうが おおいよ。",
      [{ emoji: "🍫", count: 5, label: "チョコ" }, { emoji: "🍫", count: 9, label: "チョコ" }]],
    ["🐘ぞう と 🐕いぬ、どちらが おもい？", "ぞう", "ぞうの ほうが いぬより おもいよ。"],
    ["🎂ケーキ 1こ と 🎂ケーキ 4こ、どちらが すくない？", "1こ", "1この ほうが 4こより すくないよ。",
      [{ emoji: "🎂", count: 1, label: "ケーキ" }, { emoji: "🎂", count: 4, label: "ケーキ" }]],
    ["🏠おおきいいえ と 🏠ちいさいいえ、どちらが ひろい？", "おおきいいえ", "おおきいいえの ほうが ひろいよ。"],
    ["🍓いちご 6こ と 🍓いちご 2こ、どちらが おおい？", "6こ", "2こより 6この ほうが おおいよ。",
      [{ emoji: "🍓", count: 6, label: "いちご" }, { emoji: "🍓", count: 2, label: "いちご" }]],
    ["👶あかちゃん と 👨おとな、どちらが せが たかい？", "おとな", "おとなの ほうが あかちゃんより せが たかいよ。"],
    ["🎁プレゼント 4こ と 🎁プレゼント 4こ、どちらが おおい？", "おなじ", "どちらも 4こで おなじ かずだよ。",
      [{ emoji: "🎁", count: 4, label: "プレゼント" }, { emoji: "🎁", count: 4, label: "プレゼント" }]],
  ];

  kurabekkoBase.forEach(t => {
    kurabekko.push({
      genre: "くらべっこ",
      question: t[0],
      answer: t[1],
      explanation: t[2],
      compareRows: t[3],
    });
  });

  [
    ...generateQuantityCompareQuestions(4400, 220),
    ...generateSameQuantityQuestions(4500, 20),
  ].forEach(q => {
    kurabekko.push({
      genre: "くらべっこ",
      question: q.question,
      answer: q.answer,
      explanation: q.explanation,
      compareRows: q.compareRows,
    });
  });

  // ====================
  // なかまはずれ（4つのうち1つだけちがうものをえらぶ）
  // ====================
  const hazureBase: [string, string, string][] = [
    ["いぬ・ねこ・ぞう・でんしゃ", "でんしゃ", "いぬ・ねこ・ぞうは どうぶつ。でんしゃだけ ちがうよ。"],
    ["りんご・ばなな・みかん・くるま", "くるま", "りんご・ばなな・みかんは くだもの。くるまだけ ちがうよ。"],
    ["あか・あお・きいろ・いぬ", "いぬ", "あか・あお・きいろは いろ。いぬだけ ちがうよ。"],
    ["ばす・でんしゃ・くるま・ねこ", "ねこ", "ばす・でんしゃ・くるまは のりもの。ねこだけ ちがうよ。"],
    ["えんぴつ・ノート・けしごむ・ぞう", "ぞう", "えんぴつ・ノート・けしごむは がっこうのもの。ぞうだけ ちがうよ。"],
    ["さくら・ちゅーりっぷ・ひまわり・ばす", "ばす", "さくら・ちゅーりっぷ・ひまわりは はな。ばすだけ ちがうよ。"],
    ["いす・つくえ・べっど・ねこ", "ねこ", "いす・つくえ・べっどは かぐ。ねこだけ ちがうよ。"],
    ["ちょうちょ・ありんこ・せみ・ばす", "ばす", "ちょうちょ・ありんこ・せみは むし。ばすだけ ちがうよ。"],
    ["あめ・ゆき・はれ・いぬ", "いぬ", "あめ・ゆき・はれは てんき。いぬだけ ちがうよ。"],
    ["さかな・たこ・かに・とり", "とり", "さかな・たこ・かには みずのいきもの。とりだけ ちがうよ。"],
    ["ぼうし・くつした・てぶくろ・つくえ", "つくえ", "ぼうし・くつした・てぶくろは きるもの。つくえだけ ちがうよ。"],
    ["たいこ・ぴあの・らっぱ・いぬ", "いぬ", "たいこ・ぴあの・らっぱは がっき。いぬだけ ちがうよ。"],
    ["はる・なつ・あき・ばす", "ばす", "はる・なつ・あきは きせつ。ばすだけ ちがうよ。"],
    ["て・あし・め・いす", "いす", "て・あし・めは からだ。いすだけ ちがうよ。"],
    ["にんじん・とまと・きゅうり・いぬ", "いぬ", "にんじん・とまと・きゅうりは やさい。いぬだけ ちがうよ。"],
    ["すずめ・からす・はと・ねこ", "ねこ", "すずめ・からす・はとは とりもの。ねこだけ ちがうよ。"],
    ["たいよう・つき・ほし・つくえ", "つくえ", "たいよう・つき・ほしは そらのもの。つくえだけ ちがうよ。"],
    ["まど・どあ・かぎ・ぞう", "ぞう", "まど・どあ・かぎは おうちのもの。ぞうだけ ちがうよ。"],
    ["いちご・めろん・ぶどう・くるま", "くるま", "いちご・めろん・ぶどうは くだもの。くるまだけ ちがうよ。"],
    ["まる・さんかく・しかく・いぬ", "いぬ", "まる・さんかく・しかくは かたち。いぬだけ ちがうよ。"],
  ];

  hazureBase.forEach(t => {
    nakamahazure.push({
      genre: "なかまはずれ",
      question: `${t[0]}　このなかで なかまはずれは どれ？`,
      answer: t[1],
      explanation: t[2],
    });
  });

  generateNakamahazureQuestions(4700, 10).forEach(q => {
    nakamahazure.push({
      genre: "なかまはずれ",
      question: `${q.question}　このなかで なかまはずれは どれ？`,
      answer: q.answer,
      explanation: q.explanation,
    });
  });

  // ====================
  // なぞなぞ（ヒントから こたえを かんがえる）
  // ====================
  const nazonazoBase: [string, string, string][] = [
    ["きいろくて ながい。さるが だいすき。なあに？", "ばなな", "さるが すきな きいろい くだものは ばななだよ。"],
    ["あかくて まるい。きに なる くだもの。なあに？", "りんご", "あかくて まるい くだものは りんごだよ。"],
    ["おおきくて はなが ながい どうぶつ。なあに？", "ぞう", "はなが ながい どうぶつは ぞうだよ。"],
    ["わんわん なく どうぶつ。なあに？", "いぬ", "わんわん なくのは いぬだよ。"],
    ["にゃーにゃー なく どうぶつ。なあに？", "ねこ", "にゃーにゃー なくのは ねこだよ。"],
    ["そらを とぶ のりもの。つばさが あるよ。なあに？", "ひこうき", "そらを とぶ のりものは ひこうきだよ。"],
    ["せんろの うえを はしる のりもの。なあに？", "でんしゃ", "せんろを はしる のりものは でんしゃだよ。"],
    ["あめの ひに さす どうぐ。なあに？", "かさ", "あめの ひに さすのは かさだよ。"],
    ["あたまに かぶる もの。なあに？", "ぼうし", "あたまに かぶるのは ぼうしだよ。"],
    ["あしに はく もの。なあに？", "くつ", "あしに はくのは くつだよ。"],
    ["よるに そらに でる、まるい ひかりもの。なあに？", "つき", "よるの そらの まるい ひかりは つきだよ。"],
    ["あさに でる、あかるくて あつい もの。なあに？", "たいよう", "あさに でる あかるいものは たいようだよ。"],
    ["3つの かどが ある かたち。おにぎりに にてる。なあに？", "さんかく", "かどが 3つの かたちは さんかくだよ。"],
    ["ゆきが ふる、さむい きせつ。なあに？", "ふゆ", "ゆきが ふる さむい きせつは ふゆだよ。"],
    ["はなが さく、あたたかい きせつ。なあに？", "はる", "はなが さく あたたかい きせつは はるだよ。"],
    ["みずの なかを およぐ いきもの。えらで いきをするよ。なあに？", "さかな", "みずの なかを およぐのは さかなだよ。"],
    ["だいだいいろで まるい、ふゆに たべる くだもの。なあに？", "みかん", "だいだいいろの くだものは みかんだよ。"],
    ["くびが とても ながい どうぶつ。なあに？", "きりん", "くびが ながい どうぶつは きりんだよ。"],
    ["しろくて つめたい、そらから ふる もの。なあに？", "ゆき", "そらから ふる しろくて つめたいものは ゆきだよ。"],
    ["みみが ながくて ぴょんぴょん はねる どうぶつ。なあに？", "うさぎ", "みみが ながくて はねる どうぶつは うさぎだよ。"],
  ];

  nazonazoBase.forEach(t => {
    nazonazo.push({
      genre: "なぞなぞ",
      question: t[0],
      answer: t[1],
      explanation: t[2],
    });
  });

  generateRiddleQuestions(4900, 3, 10).forEach(q => {
    nazonazo.push({
      genre: "なぞなぞ",
      question: q.question,
      answer: q.answer,
      explanation: q.explanation,
    });
  });

  // ====================
  // おかね（こうかを かぞえる）
  // ====================
  const okaneBase: [string, string, string][] = [
    ["10円玉が 2まい。あわせて いくら？", "20円", "10円が 2まいで 20円だよ。"],
    ["10円玉が 3まい。あわせて いくら？", "30円", "10円が 3まいで 30円だよ。"],
    ["5円玉が 2まい。あわせて いくら？", "10円", "5円が 2まいで 10円だよ。"],
    ["5円玉が 4まい。あわせて いくら？", "20円", "5円が 4まいで 20円だよ。"],
    ["1円玉が 5まい。あわせて いくら？", "5円", "1円が 5まいで 5円だよ。"],
    ["1円玉が 8まい。あわせて いくら？", "8円", "1円が 8まいで 8円だよ。"],
    ["10円玉が 1まいと 1円玉が 3まい。あわせて いくら？", "13円", "10円と 1円が3まいで 13円だよ。"],
    ["10円玉が 2まいと 1円玉が 4まい。あわせて いくら？", "24円", "10円が2まいと 1円が4まいで 24円だよ。"],
    ["5円玉が 1まいと 1円玉が 2まい。あわせて いくら？", "7円", "5円と 1円が2まいで 7円だよ。"],
    ["50円玉は、10円玉なんまいと おなじ？", "5まい", "50円は 10円玉 5まい分だよ。"],
    ["100円玉は、10円玉なんまいと おなじ？", "10まい", "100円は 10円玉 10まい分だよ。"],
    ["10円玉が 4まい。あわせて いくら？", "40円", "10円が 4まいで 40円だよ。"],
    ["10円玉が 5まい。あわせて いくら？", "50円", "10円が 5まいで 50円だよ。"],
    ["5円玉が 3まい。あわせて いくら？", "15円", "5円が 3まいで 15円だよ。"],
    ["1円玉が 6まい。あわせて いくら？", "6円", "1円が 6まいで 6円だよ。"],
    ["10円玉が 1まいと 5円玉が 1まい。あわせて いくら？", "15円", "10円と 5円で 15円だよ。"],
    ["10円玉が 2まいと 5円玉が 1まい。あわせて いくら？", "25円", "10円が2まいと 5円で 25円だよ。"],
    ["50円玉が 2まい。あわせて いくら？", "100円", "50円が 2まいで 100円だよ。"],
    ["10円玉が 6まい。あわせて いくら？", "60円", "10円が 6まいで 60円だよ。"],
    ["1円玉が 9まい。あわせて いくら？", "9円", "1円が 9まいで 9円だよ。"],
  ];

  okaneBase.forEach(t => {
    okane.push({
      genre: "おかね",
      question: t[0],
      answer: t[1],
      explanation: t[2],
      money: parseMoney(t[0]),
    });
  });

  [...generateCoinSumQuestions(4100, 120), ...generateItemSumQuestions(4200, 120)].forEach(q => {
    okane.push({
      genre: "おかね",
      question: q.question,
      answer: q.answer,
      explanation: q.explanation,
      money: parseMoney(q.question),
    });
  });

  // ====================
  // つみき（りったいを かぞえる くうかん認知）
  // 初級は1れつ（全部見える）、中級は2れつ、上級は3れつ。
  // 2れつ以上は、手前にかくれて見えないつみきも数える空間把握の問題にする
  // ====================
  const tsumikiShapes: CubeShape[] = [];
  for (let a = 1; a <= 6; a++) {
    for (let b = 1; b <= 6; b++) {
      if (a === b) continue;
      tsumikiShapes.push([[a, b]]);
    }
  }
  for (let a = 1; a <= 4; a++) {
    for (let b = 1; b <= 4; b++) {
      for (let c = 1; c <= 4; c++) {
        tsumikiShapes.push([[a, b, c]]);
      }
    }
  }
  for (let a = 1; a <= 3; a++) {
    for (let b = 1; b <= 3; b++) {
      for (let c = 1; c <= 3; c++) {
        for (let d = 1; d <= 3; d++) {
          tsumikiShapes.push([[a, b, c, d]]);
        }
      }
    }
  }
  for (let a = 1; a <= 2; a++) {
    for (let b = 1; b <= 2; b++) {
      for (let c = 1; c <= 2; c++) {
        for (let d = 1; d <= 2; d++) {
          for (let e = 1; e <= 2; e++) {
            tsumikiShapes.push([[a, b, c, d, e]]);
          }
        }
      }
    }
  }

  // 中級：2れつ（手前にかくれるつみきも数える）
  // 「あるかないか判断できる」条件で形が減るため、高さの上限を少し広げて
  // 問題数を保っている（合計は10こまでのまま）
  tsumikiShapes.push(...multiRowCubeShapes(2, 2, 4, 10, 40));
  tsumikiShapes.push(...multiRowCubeShapes(2, 3, 3, 10, 24));
  // 上級：3れつ（小さめの形から）
  tsumikiShapes.push(...multiRowCubeShapes(3, 2, 3, 10, 16));

  const tsumiki: Question[] = tsumikiShapes.map(shape => ({
    genre: "🧊 つみき",
    question: "つみきは ぜんぶで なんこ？",
    answer: `${totalCubes(shape)}こ`,
    explanation: describeCubes(shape),
    cubes: shape,
    // 1れつ=初級、2れつ=中級、3れつ=上級（やさしい順に並ぶ）
    difficulty: shape.length,
  }));

  // ====================
  // おなじかたち（てんをむすんだ ずけいを かきうつす）
  // ====================
  const onajikatachi: Question[] = buildDotFigurePool(dotFiguresSize2, 2, 220, 4000).map(figure => ({
    genre: "✏️ おなじかたち",
    question: "みぎの てんを せんで むすんで、ひだりと おなじ かたちを かいてね。",
    answer: "てほんと おなじ かたちに なったかな？",
    explanation: "てんを じゅんばんに たどりながら かくと、きれいに かけるよ。",
    dotFigure: figure,
  }));

  const suiri: Question[] = generateSuiriQuestions4().map(q => ({
    genre: "すいり",
    question: q.question,
    answer: q.answer,
    explanation: q.explanation,
    difficulty: q.difficulty,
    suiriScene: q.suiriScene,
    comparePeople: q.comparePeople,
  }));

  const kokki: Question[] = generateKokkiQuestions4().map(q => ({
    genre: "こっき",
    question: q.question,
    answer: q.answer,
    explanation: q.explanation,
    difficulty: q.difficulty,
    flagKey: q.flagKey,
    flagKeys: q.flagKeys,
  }));

  // かいてん・せんたいしょう・うえ/よこから みる・けいようし（イラスト・書きこみ式）
  const kaiten: Question[] = generateKaiten(4);
  const sentaisho: Question[] = generateSentaisho(4);
  const mikata: Question[] = generateMikata(4);
  const keiyoushi: Question[] = generateKeiyoushi(4);

  return { sansu, ronri, pattern, hiragana, nakamawake, kurabekko, nakamahazure, nazonazo, okane, tsumiki, onajikatachi, suiri, kokki, kaiten, sentaisho, mikata, keiyoushi };
}
