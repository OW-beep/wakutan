import type { Figure } from "./figureTypes";
import { generateKaiten, generateKuriagari, generateKurisagari, generateOkaneKeisan, generateOtsuri, generateSentaisho, generateMikata, generateKeiyoushi } from "./figureQuestions";
import { parseMoney } from "./moneyParser";
import { CubeShape, totalCubes, describeCubes, multiRowCubeShapes } from "./cubeShapes";
import { DotFigure, dotFiguresSize3, buildDotFigurePool } from "./dotFigures";
import { generateCoinSumQuestions, generateItemSumQuestions } from "./okaneQuestions";
import { generateNumberSequenceQuestions, generateAlternatingQuestions, generateCycle3Questions } from "./ronriQuestions";
import { generateAlternatingPatternQuestions, generateTriplePatternQuestions, generateQuadPatternQuestions } from "./patternQuestions";
import { generateQuantityCompareQuestions, generateDifferenceQuestions, generateSameQuantityQuestions } from "./kurabekkoQuestions";
import { generateNakamawakeQuestions, generateNakamahazureQuestions } from "./categoryQuestions";
import { generateFirstSoundQuestions } from "./hiraganaQuestions";
import { generateRiddleQuestions } from "./nazonazoQuestions";
import { generateFactLookupQuestions, generateSimpleWordProblems } from "./mojiQuestions";
import { generateSuiriQuestions5 } from "./suiriQuestions";
import { generateKokkiQuestions5 } from "./kokkiQuestions";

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

export function generate5Questions() {

  const sansu: Question[] = [];
  const ronri: Question[] = [];
  const pattern: Question[] = [];
  const hiragana: Question[] = [];
  const nakamawake: Question[] = [];
  const kurabekko: Question[] = [];
  const nakamahazure: Question[] = [];
  const moji: Question[] = [];
  const nazonazo: Question[] = [];
  const okane: Question[] = [];

  // ====================
  // さんすう（たしざん・ひきざん・ぶんしょうだい）
  // かんたん（10までの かず）→ すこしむずかしい（20までの かず）の 2だんかいで
  // difficulty をつけて、印刷したときに やさしい→むずかしい の じゅんに ならぶようにする
  // ====================
  const sansuTemplates = [
    (a: number, b: number) => `${a} + ${b} = ?`,
    (a: number, b: number) => `あめが ${a} こと ${b} こ。あわせていくつ？`,
    (a: number, b: number) => `どんぐりが ${a} こと ${b} こ。ぜんぶでいくつ？`,
    (a: number, b: number) => `おりがみが ${a} まいと ${b} まい。あわせてなんまい？`,
    (a: number, b: number) => `シールが ${a} まいと ${b} まい。ぜんぶでなんまい？`,
    (a: number, b: number) => `クッキーが ${a} こと ${b} こ。あわせていくつ？`,
  ];

  const subTemplates = [
    (a: number, b: number) => `${a} - ${b} = ?`,
    (a: number, b: number) => `あめが ${a} こ ありました。${b} こ たべました。のこりは いくつ？`,
    (a: number, b: number) => `シールが ${a} まい あります。${b} まい つかいました。のこりは なんまい？`,
    (a: number, b: number) => `どんぐりが ${a} こ ありました。${b} こ あげました。のこりは いくつ？`,
  ];

  let sansuIndex = 0;
  for (let a = 1; a <= 20; a++) {
    for (let b = 1; b <= 20; b++) {
      const tpl = sansuTemplates[sansuIndex % sansuTemplates.length];
      sansu.push({
        genre: "さんすう",
        question: tpl(a, b),
        answer: `${a + b}`,
        explanation: `${a} と ${b} を あわせると ${a + b} だよ。`,
        difficulty: Math.max(a, b) <= 10 ? 1 : 2,
      });
      sansuIndex++;
    }
  }

  let subIndex = 0;
  for (let a = 2; a <= 20; a++) {
    for (let b = 1; b < a; b++) {
      const tpl = subTemplates[subIndex % subTemplates.length];
      sansu.push({
        genre: "さんすう",
        question: tpl(a, b),
        answer: `${a - b}`,
        explanation: `${a} から ${b} を とると ${a - b} だよ。`,
        difficulty: Math.max(a, b) <= 10 ? 1 : 2,
      });
      subIndex++;
    }
  }

  // ====================
  // しこうパズル（ルールりかい）
  // ====================
  const ronliBase: [string, string, string][] = [
    ["【ならび】1 → 3 → 5 → 7 → □", "9", "2ずつ ふえているよ。"],
    ["【きまり】あか → あお → あか → あお → □", "あか", "あかと あおが こうごに ならんでいるよ。"],
    ["【じゅんばん】あさ → ひる → よる → □", "あさ", "あさ・ひる・よるの じゅんばんが くりかえすよ。"],
    ["【ならび】2 → 4 → 6 → 8 → □", "10", "2ずつ ふえているよ。"],
    ["【きまり】おおきい → ふつう → ちいさい → おおきい → □", "ふつう", "おおきい・ふつう・ちいさいの じゅんに くりかえすよ。"],
    ["【じゅんばん】はる → なつ → あき → ふゆ → □", "はる", "きせつの じゅんばんが くりかえすよ。"],
    ["【ならび】10 → 8 → 6 → □", "4", "2ずつ へっているよ。"],
    ["【きまり】まる → さんかく → しかく → まる → □", "さんかく", "まる・さんかく・しかくの じゅんに くりかえすよ。"],
    ["【ならび】5 → 10 → 15 → □", "20", "5ずつ ふえているよ。"],
    ["【きまり】あさごはん → ひるごはん → ばんごはん → □", "あさごはん", "ごはんの じゅんばんが くりかえすよ。"],
    ["AはBよりせが たかい。BはCよりせが たかい。いちばんひくいのはだれ？", "C", "A>B>Cの じゅんなので、いちばん ひくいのはCだよ。"],
    ["げつよう → かよう → すいよう → □", "もくよう", "ようびの じゅんに すすんでいるよ。"],
    ["【ならび】20 → 15 → 10 → □", "5", "5ずつ へっているよ。"],
    ["【きまり】あつい → さむい → あつい → さむい → □", "あつい", "あついと さむいが こうごに ならんでいるよ。"],
    ["【ならび】4 → 8 → 12 → □", "16", "4ずつ ふえているよ。"],
    ["【きまり】あける → しめる → あける → しめる → □", "あける", "あけると しめるが こうごに ならんでいるよ。"],
    ["【じゅんばん】1がつ → 2がつ → 3がつ → □", "4がつ", "1かげつずつ すすんでいるよ。"],
    ["【ならび】30 → 25 → 20 → □", "15", "5ずつ へっているよ。"],
    ["【きまり】ながい → みじかい → ふつう → ながい → □", "みじかい", "ながい・みじかい・ふつうの じゅんに くりかえすよ。"],
    ["AはBよりおもい。BはCよりおもい。いちばんかるいのは？", "C", "A>B>Cの じゅんなので、いちばん かるいのはCだよ。"],
  ];

  ronliBase.forEach(t => {
    const alreadyComplete = t[0].endsWith("？");
    ronri.push({
      genre: "ろんり",
      question: alreadyComplete ? t[0] : `${t[0]} つぎはどれかな？`,
      answer: t[1],
      explanation: t[2],
    });
  });

  const ronriStarts5: number[] = [];
  for (let s = 1; s <= 30; s++) ronriStarts5.push(s);
  [
    ...generateNumberSequenceQuestions(ronriStarts5, [1, 2, 3, 4, 5]),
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
    ["🍎 🍇 🍎 🍇 🍎 □", "🍇", "🍎と 🍇が こうごに ならんでいるよ。"],
    ["あ い あ い □", "あ", "「あ」と「い」が こうごに ならんでいるよ。"],
    ["○ △ ○ △ □", "○", "○と △が こうごに ならんでいるよ。"],
    ["🍌 🍓 🍌 🍓 🍌 □", "🍓", "🍌と 🍓が こうごに ならんでいるよ。"],
    ["あか あお きいろ あか あお □", "きいろ", "あか・あお・きいろの じゅんに くりかえすよ。"],
    ["🍎 🍇 🍌 🍎 🍇 🍌 □", "🍎", "🍎・🍇・🍌の じゅんに くりかえすよ。"],
    ["★ ★ ♥ ★ ★ □", "♥", "★が2つ、♥が1つの じゅんに くりかえすよ。"],
    ["おお ちゅう ちい おお ちゅう □", "ちい", "おお・ちゅう・ちいの じゅんに くりかえすよ。"],
    ["いぬ ねこ とり いぬ ねこ □", "とり", "いぬ・ねこ・とりの じゅんに くりかえすよ。"],
    ["🐶 🐱 🐰 🐶 🐱 □", "🐰", "🐶・🐱・🐰の じゅんに くりかえすよ。"],
    ["● ▲ ■ ● ▲ □", "■", "●・▲・■の じゅんに くりかえすよ。"],
    ["うえ みぎ した ひだり うえ □", "みぎ", "うえ・みぎ・した・ひだりの じゅんに くりかえすよ。"],
    ["🐟 🐢 🐟 🐢 🐟 □", "🐢", "🐟と 🐢が こうごに ならんでいるよ。"],
    ["さかな とり むし さかな とり □", "むし", "さかな・とり・むしの じゅんに くりかえすよ。"],
    ["おおい ふつう すくない おおい ふつう □", "すくない", "おおい・ふつう・すくないの じゅんに くりかえすよ。"],
    ["A B C A B □", "C", "A・B・Cの じゅんに くりかえすよ。"],
    ["🚗 🚌 🚗 🚌 🚗 □", "🚌", "🚗と 🚌が こうごに ならんでいるよ。"],
    ["すき きらい ふつう すき きらい □", "ふつう", "すき・きらい・ふつうの じゅんに くりかえすよ。"],
    ["🌸 🌻 🌷 🌸 🌻 □", "🌷", "🌸・🌻・🌷の じゅんに くりかえすよ。"],
    ["🍊 🍉 🍊 🍉 □", "🍊", "🍊と 🍉が こうごに ならんでいるよ。"],
  ];

  patternBase.forEach(t => {
    pattern.push({
      genre: "パターン",
      question: `${t[0]} → つぎはどれかな？`,
      answer: t[1],
      explanation: t[2],
    });
  });

  [
    ...generateAlternatingPatternQuestions(),
    ...generateTriplePatternQuestions(),
    ...generateQuadPatternQuestions(),
  ].forEach(q => {
    pattern.push({
      genre: "パターン",
      question: `${q.question} → つぎはどれかな？`,
      answer: q.answer,
      explanation: q.explanation,
    });
  });

  // ====================
  // ひらがな（おんいんにんしき：はじめのおとがおなじことば）
  // ====================
  const phonicsBase: { sound: string; words: string[]; a: string }[] = [
    { sound: "あ", words: ["あり", "いぬ", "うさぎ"], a: "あり" },
    { sound: "か", words: ["かめ", "とり", "ねこ"], a: "かめ" },
    { sound: "さ", words: ["さかな", "くるま", "ほし"], a: "さかな" },
    { sound: "た", words: ["たいよう", "つき", "いぬ"], a: "たいよう" },
    { sound: "な", words: ["なす", "りんご", "くつ"], a: "なす" },
    { sound: "は", words: ["はな", "みかん", "つくえ"], a: "はな" },
    { sound: "ま", words: ["まど", "いす", "ほん"], a: "まど" },
    { sound: "や", words: ["やさい", "くも", "とけい"], a: "やさい" },
    { sound: "ら", words: ["らっぱ", "かさ", "き"], a: "らっぱ" },
    { sound: "わ", words: ["わに", "ふね", "つき"], a: "わに" },
    { sound: "き", words: ["きりん", "ぞう", "うま"], a: "きりん" },
    { sound: "し", words: ["しか", "とら", "くま"], a: "しか" },
    { sound: "ち", words: ["ちょうちょ", "せみ", "あり"], a: "ちょうちょ" },
    { sound: "に", words: ["にんじん", "とまと", "なす"], a: "にんじん" },
    { sound: "ひ", words: ["ひこうき", "でんしゃ", "ふね"], a: "ひこうき" },
    { sound: "め", words: ["めがね", "とけい", "かばん"], a: "めがね" },
    { sound: "く", words: ["くつ", "ぼうし", "てぶくろ"], a: "くつ" },
    { sound: "ふ", words: ["ふうせん", "たこ", "こま"], a: "ふうせん" },
    { sound: "そ", words: ["そら", "うみ", "やま"], a: "そら" },
    { sound: "つ", words: ["つき", "ほし", "くも"], a: "つき" },
  ];

  phonicsBase.forEach(p => {
    hiragana.push({
      genre: "ことば",
      question: `【はじめのおと】「${p.sound}」から はじまる ことばは どれ？（${p.words.join("・")}）`,
      answer: p.a,
      explanation: `「${p.a}」は「${p.sound}」から はじまることばだよ。`,
    });
  });

  generateFirstSoundQuestions(5800, 8).forEach(q => {
    hiragana.push({
      genre: "ことば",
      question: q.question,
      answer: q.answer,
      explanation: q.explanation,
    });
  });

  // ====================
  // なかまわけ（4つのうち、にたなかまのなかに まぎらわしい1つがまざる）
  // ====================
  const groups: { c: string; items: string[]; a: string; hint: string }[] = [
    { c: "やさい", items: ["にんじん", "とまと", "きゅうり", "りんご"], a: "にんじん とまと きゅうり", hint: "りんごは たべものだけど「くだもの」だよ。" },
    { c: "どうぶつ（4ほんあし）", items: ["いぬ", "ねこ", "うま", "とり"], a: "いぬ ねこ うま", hint: "とりは どうぶつだけど あしが2ほんだよ。" },
    { c: "のりもの（りくをはしる）", items: ["くるま", "ばす", "じてんしゃ", "ふね"], a: "くるま ばす じてんしゃ", hint: "ふねは のりものだけど みずのうえをはしるよ。" },
    { c: "くだもの", items: ["りんご", "いちご", "ぶどう", "にんじん"], a: "りんご いちご ぶどう", hint: "にんじんは たべものだけど「やさい」だよ。" },
    { c: "そらをとぶむし", items: ["ちょうちょ", "とんぼ", "はち", "ありんこ"], a: "ちょうちょ とんぼ はち", hint: "ありんこは むしだけど そらをとばないよ。" },
    { c: "がっこうのもちもの", items: ["えんぴつ", "ノート", "けしごむ", "スプーン"], a: "えんぴつ ノート けしごむ", hint: "スプーンはどうぐだけど「たべるためのもの」だよ。" },
    { c: "つめたいたべもの", items: ["アイス", "かきごおり", "シャーベット", "スープ"], a: "アイス かきごおり シャーベット", hint: "スープはたべものだけど あたたかいよ。" },
    { c: "みずのなかのいきもの", items: ["さかな", "たこ", "かに", "とり"], a: "さかな たこ かに", hint: "とりは いきものだけど そらをとぶよ。" },
    { c: "きせつのぎょうじ", items: ["おしょうがつ", "たなばた", "はなび", "たんじょうび"], a: "おしょうがつ たなばた はなび", hint: "たんじょうびは ぎょうじだけど まいとしひにちがひとによってちがうよ。" },
    { c: "がっき", items: ["ぴあの", "たいこ", "らっぱ", "テレビ"], a: "ぴあの たいこ らっぱ", hint: "テレビはどうぐだけど おんがくをえんそうするものではないよ。" },
    { c: "はな", items: ["さくら", "ちゅーりっぷ", "ひまわり", "きゃべつ"], a: "さくら ちゅーりっぷ ひまわり", hint: "きゃべつは やさいとしてたべるしょくぶつだよ。" },
    { c: "とりもの（みずのなかでおよぐ）", items: ["ぺんぎん", "あひる", "かも", "すずめ"], a: "ぺんぎん あひる かも", hint: "すずめは とりだけど みずのなかではおよがないよ。" },
    { c: "ちょうりきぐ", items: ["なべ", "フライパン", "おたま", "はさみ"], a: "なべ フライパン おたま", hint: "はさみは りょうりのどうぐではなく きるためのどうぐだよ。" },
    { c: "ふゆにみられるもの", items: ["ゆき", "こおり", "つらら", "あめ"], a: "ゆき こおり つらら", hint: "あめは ふゆいがいにもふるよ。" },
    { c: "よぞらにみえるもの", items: ["つき", "ほし", "たいよう", "くも"], a: "つき ほし くも", hint: "たいようは ひるまにみえるものだよ。" },
    { c: "ぶんぼうぐ", items: ["えんぴつ", "けしごむ", "じょうぎ", "とけい"], a: "えんぴつ けしごむ じょうぎ", hint: "とけいは じかんをみるためのどうぐだよ。" },
    { c: "はやくうごくもの", items: ["ひこうき", "しんかんせん", "スポーツカー", "じてんしゃ"], a: "ひこうき しんかんせん スポーツカー", hint: "じてんしゃは ほかよりはやさがゆっくりだよ。" },
    { c: "つちのなかでそだつやさい", items: ["じゃがいも", "さつまいも", "だいこん", "きゅうり"], a: "じゃがいも さつまいも だいこん", hint: "きゅうりは つるになってそだつやさいだよ。" },
    { c: "みずにとけるちょうみりょう", items: ["さとう", "しお", "みそ", "こしょう"], a: "さとう しお みそ", hint: "こしょうは みずにとけにくいこなじょうのちょうみりょうだよ。" },
    { c: "あきにみられるもの", items: ["もみじ", "どんぐり", "きのこ", "さくら"], a: "もみじ どんぐり きのこ", hint: "さくらは はるにさくはなだよ。" },
  ];

  groups.forEach(g => {
    nakamawake.push({
      genre: "なかまわけ",
      question: `【${g.c}】${g.items.join("・")}のなかで、なかまはどれとどれ？`,
      answer: g.a,
      explanation: g.hint,
    });
  });

  generateNakamawakeQuestions(5600, 10).forEach(q => {
    nakamawake.push({
      genre: "なかまわけ",
      question: q.question,
      answer: q.answer,
      explanation: q.explanation,
    });
  });

  // ====================
  // くらべっこ（3つをくらべる・かずのさ）
  // ====================
  type KurabekkoRow = { emoji: string; count: number; counter?: string; label?: string };
  const kurabekkoBase: [string, string, string, KurabekkoRow[]?][] = [
    ["🍎りんご 4こ、🍊みかん 7こ、🍌ばなな 2ほん。いちばん おおいのは？", "みかん", "4こ・7こ・2ほんのなかで 7こが いちばん おおいよ。",
      [{ emoji: "🍎", count: 4, label: "りんご" }, { emoji: "🍊", count: 7, label: "みかん" }, { emoji: "🍌", count: 2, counter: "ほん", label: "ばなな" }]],
    ["えんぴつが 12cm、けしごむが 5cm、はさみが 15cm。いちばん ながいのは？", "はさみ", "12cm・5cm・15cmのなかで 15cmが いちばん ながいよ。"],
    ["🍬あめが 9こ あります。3こ たべました。のこりは あめと 4このクッキー、どちらが おおい？", "あめ", "あめは 9-3=6こ のこるので、4こより おおいよ。"],
    ["🐘ぞう、🐕いぬ、🐭ねずみ。おもい じゅんに ならべると？", "ぞう→いぬ→ねずみ", "おもさは ぞう＞いぬ＞ねずみの じゅんだよ。"],
    ["🎈ふうせんが 8こ、🎁プレゼントが 5こ。いくつ ちがう？", "3こ", "8-5=3こ ちがうよ。",
      [{ emoji: "🎈", count: 8, label: "ふうせん" }, { emoji: "🎁", count: 5, label: "プレゼント" }]],
    ["3にんのせが 100cm・120cm・110cm。いちばん ひくいのは？", "100cm", "100・120・110のなかで 100cmが いちばん ひくいよ。"],
    ["🍓いちごが 6こ あります。2こ たべました。のこりと、5この クッキー、どちらが すくない？", "いちご", "いちごは 6-2=4こ のこるので、5こより すくないよ。"],
    ["あかいテープが 20cm、あおいテープが 14cm。どちらが みじかい？", "あおいテープ", "14cmは 20cmより みじかいよ。"],
    ["🚗くるまが 3だい、🚲じてんしゃが 9だい。いくつ ちがう？", "6だい", "9-3=6だい ちがうよ。",
      [{ emoji: "🚗", count: 3, counter: "だい", label: "くるま" }, { emoji: "🚲", count: 9, counter: "だい", label: "じてんしゃ" }]],
    ["クラスのにんかずが 25にん、となりのクラスが 28にん。どちらが おおい？", "となりのクラス", "28にんは 25にんより おおいよ。"],
    ["🎨クレヨンが 16しょく、🖍️いろえんぴつが 24しょく。どちらが おおい？", "いろえんぴつ", "24しょくは 16しょくより おおいよ。"],
    ["きのうのきおんが 20ど、きょうのきおんが 25ど。どちらが あつい？", "きょう", "25どは 20どより あついよ。"],
    ["🐟さかなつりで Aちゃんが 6ひき、Bちゃんが 4ひき つりました。ちがいは？", "2ひき", "6-4=2ひき ちがうよ。",
      [{ emoji: "🐟", count: 6, counter: "ひき", label: "Aちゃん" }, { emoji: "🐟", count: 4, counter: "ひき", label: "Bちゃん" }]],
    ["ノートが 30ページ、えほんが 18ページ。どちらが すくない？", "えほん", "18ページは 30ページより すくないよ。"],
    ["🚌バスていまで Aさんのいえから 300m、Bさんのいえから 450m。どちらが ちかい？", "Aさんのいえ", "300mは 450mより ちかいよ。"],
    ["🍭あめを Aくんが 8こ、Bくんが 5こ、Cくんが 11こ もっています。いちばん おおいのは？", "Cくん", "8・5・11のなかで 11こが いちばん おおいよ。"],
    ["プールのみずのふかさが 80cm、Aちゃんのしんちょうが 100cm。どちらが ふかい／たかい？", "Aちゃんのしんちょう", "100cmは 80cmより たかいよ。"],
    ["あさごはんに かかったじかんが 15分、よるごはんに かかったじかんが 25分。どちらが みじかい？", "あさごはん", "15分は 25分より みじかいよ。"],
    ["きょうしつに おとこのこが 14にん、おんなのこが 12にん。どちらが おおい？", "おとこのこ", "14にんは 12にんより おおいよ。"],
    ["🐎うまと 🐕いぬ、どちらが はやく はしれる？", "うま", "うまの ほうが いぬより はやく はしれるよ。"],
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
    ...generateQuantityCompareQuestions(5400, 130),
    ...generateDifferenceQuestions(5500, 90),
    ...generateSameQuantityQuestions(5600, 20),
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
  // なかまはずれ（すこしまぎらわしい4つから1つをえらぶ）
  // ====================
  const hazureBase: [string, string, string][] = [
    ["りんご・とり・みかん・ぶどう", "とり", "りんご・みかん・ぶどうは くだもの。とりだけ どうぶつだよ。"],
    ["いぬ・ねこ・うま・さかな", "さかな", "いぬ・ねこ・うまは 4ほんあしの どうぶつ。さかなだけ ちがうよ。"],
    ["くるま・ばす・じてんしゃ・ふね", "ふね", "くるま・ばす・じてんしゃは りくをはしる。ふねだけ みずのうえだよ。"],
    ["ちょうちょ・とんぼ・はち・かたつむり", "かたつむり", "ちょうちょ・とんぼ・はちは そらをとべる。かたつむりだけ とべないよ。"],
    ["ぴあの・たいこ・らっぱ・テレビ", "テレビ", "ぴあの・たいこ・らっぱは がっき。テレビだけ ちがうよ。"],
    ["あさごはん・ひるごはん・ばんごはん・おやつ", "おやつ", "あさ・ひる・ばんごはんは しょくじ。おやつだけ きまったじかんじゃないよ。"],
    ["にんじん・とまと・きゅうり・りんご", "りんご", "にんじん・とまと・きゅうりは やさい。りんごだけ くだものだよ。"],
    ["さかな・たこ・かに・とり", "とり", "さかな・たこ・かには みずのなかのいきもの。とりだけ そらをとぶよ。"],
    ["げつようび・かようび・すいようび・4がつ", "4がつ", "げつ・か・すいようびは ようび。4がつだけ がつだよ。"],
    ["はる・なつ・あき・にちようび", "にちようび", "はる・なつ・あきは きせつ。にちようびだけ ようびだよ。"],
    ["えんぴつ・ノート・けしごむ・スプーン", "スプーン", "えんぴつ・ノート・けしごむは がっこうのもちもの。スプーンだけ しょくじのどうぐだよ。"],
    ["あか・あお・きいろ・まる", "まる", "あか・あお・きいろは いろ。まるだけ かたちだよ。"],
    ["まる・さんかく・しかく・あか", "あか", "まる・さんかく・しかくは かたち。あかだけ いろだよ。"],
    ["1がつ・2がつ・3がつ・げつようび", "げつようび", "1がつ・2がつ・3がつは がつ。げつようびだけ ようびだよ。"],
    ["おとうさん・おかあさん・せんせい・きょうだい", "せんせい", "おとうさん・おかあさん・きょうだいは かぞく。せんせいだけ かぞくじゃないよ。"],
    ["なつ・あき・ふゆ・げつようび", "げつようび", "なつ・あき・ふゆは きせつ。げつようびだけ ようびだよ。"],
    ["サッカー・やきゅう・すいえい・れいぞうこ", "れいぞうこ", "サッカー・やきゅう・すいえいは スポーツ。れいぞうこだけ かでんだよ。"],
    ["いちご・すいか・めろん・きゅうり", "きゅうり", "いちご・すいか・めろんは くだもの。きゅうりだけ やさいだよ。"],
    ["あさ・ひる・よる・きょう", "きょう", "あさ・ひる・よるは 1にちのなかのじかんたい。きょうだけ ひにちをあらわすことばだよ。"],
    ["いぬ・ねこ・きりん・さかな", "さかな", "いぬ・ねこ・きりんは 4ほんあしの どうぶつ。さかなだけ ちがうよ。"],
  ];

  hazureBase.forEach(t => {
    nakamahazure.push({
      genre: "なかまはずれ",
      question: `${t[0]}　このなかで なかまはずれは どれ？`,
      answer: t[1],
      explanation: t[2],
    });
  });

  generateNakamahazureQuestions(5700, 10).forEach(q => {
    nakamahazure.push({
      genre: "なかまはずれ",
      question: `${q.question}　このなかで なかまはずれは どれ？`,
      answer: q.answer,
      explanation: q.explanation,
    });
  });

  // ====================
  // もじのよみとき（みじかいぶんをよんでこたえる）
  // ====================
  const mojiBase: [string, string, string][] = [
    ["たろうくんは りんごを 2こ、みかんを 3こ もっています。あわせて なんこ？", "5こ", "2こと 3こを あわせると 5こだよ。"],
    ["はなこさんのいぬのなまえは「ぽち」です。はなこさんのいぬのなまえは？", "ぽち", "ぶんのなかに「ぽち」とかいてあるよ。"],
    ["こうえんに こどもが 4にん いました。あとから ふたり きました。ぜんぶで なんにん？", "6にん", "4にんと 2にんを あわせると 6にんだよ。"],
    ["けんくんは あかい ぼうしを かぶっています。けんくんの ぼうしは なにいろ？", "あかい", "ぶんのなかに「あかい ぼうし」と かいてあるよ。"],
    ["さくらさんは ほんを 3さつ もっていました。1さつ ともだちにあげました。のこりは なんさつ？", "2さつ", "3-1=2さつ のこるよ。"],
    ["ゆうたくんは まいあさ 7じに おきます。ゆうたくんが おきるじかんは？", "7じ", "ぶんのなかに「7じに おきます」とかいてあるよ。"],
    ["みさきさんは あめを 5こ もらいました。2こ たべました。のこりは なんこ？", "3こ", "5-2=3こ のこるよ。"],
    ["だいちくんの すきな どうぶつは ぞうです。だいちくんの すきな どうぶつは？", "ぞう", "ぶんのなかに「すきな どうぶつは ぞう」と かいてあるよ。"],
    ["こうえんに あかいはなが 3つ、しろいはなが 4つ さいています。はなは ぜんぶで いくつ？", "7つ", "3つと 4つを あわせると 7つだよ。"],
    ["ゆいさんは 5さいで、おにいさんは ゆいさんより 3さい としうえです。おにいさんは なんさい？", "8さい", "5+3=8さいだよ。"],
    ["こうたくんは えんぴつを 6ほん もっています。2ほん なくしました。のこりは なんぼん？", "4ほん", "6-2=4ほん のこるよ。"],
    ["みずきさんの すきな いろは みどりです。みずきさんの すきな いろは？", "みどり", "ぶんのなかに「すきな いろは みどり」と かいてあるよ。"],
    ["こうえんに おおきい すべりだいと ちいさい ブランコが あります。おおきいのは どちら？", "すべりだい", "ぶんのなかに「おおきい すべりだい」と かいてあるよ。"],
    ["りくとくんは かめを 2ひき、きんぎょを 5ひき かっています。あわせて なんびき？", "7ひき", "2ひきと 5ひきを あわせると 7ひきだよ。"],
    ["あおいさんは ほんを よむのが すきです。まいにち 10分 よみます。いっしゅうかんで なんぷん？", "70分", "10分×7にち=70分だよ。"],
    ["だいごくんは バナナを 3ぼん もっていました。おかあさんに 1ぽん あげました。のこりは？", "2ほん", "3-1=2ほん のこるよ。"],
    ["ゆうなさんの がっこうは 8じ15分に はじまります。ゆうなさんの がっこうが はじまる じかんは？", "8じ15分", "ぶんのなかに「8じ15分に はじまります」と かいてあるよ。"],
    ["けんとくんは しゅくだいを 5もん やりました。あと 3もん のこっています。ぜんぶで なんもん？", "8もん", "5もんと 3もんを あわせると 8もんだよ。"],
    ["さやかさんは いぬを 1ぴき、ねこを 2ひき かっています。どうぶつは ぜんぶで なんびき？", "3びき", "1ぴきと 2ひきを あわせると 3びきだよ。"],
    ["ももかさんは クッキーを 4まい やいて、2まい おとうとにあげました。のこりは？", "2まい", "4-2=2まい のこるよ。"],
  ];

  mojiBase.forEach(t => {
    moji.push({
      genre: "もじのよみとき",
      question: t[0],
      answer: t[1],
      explanation: t[2],
    });
  });

  [
    ...generateFactLookupQuestions(5910, 100),
    ...generateSimpleWordProblems(5920, 120),
  ].forEach(q => {
    moji.push({
      genre: "もじのよみとき",
      question: q.question,
      answer: q.answer,
      explanation: q.explanation,
    });
  });

  // ====================
  // なぞなぞ（2〜3つの ヒントから こたえを かんがえる）
  // ====================
  const nazonazoBase: [string, string, string][] = [
    ["きいろくて、ながくて、さるが すきな くだもの。なあに？", "ばなな", "3つの ヒントに あう くだものは ばななだよ。"],
    ["あかくて、まるくて、きに なる くだもの。なあに？", "りんご", "あかくて まるい くだものは りんごだよ。"],
    ["おおきくて、はなが ながくて、みみも おおきい どうぶつ。なあに？", "ぞう", "はなも みみも おおきい どうぶつは ぞうだよ。"],
    ["くびが ながくて、もようが ある どうぶつ。なあに？", "きりん", "くびが ながく もようが ある どうぶつは きりんだよ。"],
    ["そらを とんで、はねが あって、たまごを うむ どうぶつ。なあに？", "とり", "とんで たまごを うむ どうぶつは とりだよ。"],
    ["みずの なかで いきて、えらで こきゅうする いきもの。なあに？", "さかな", "えらで いきをする いきものは さかなだよ。"],
    ["4つの タイヤが あって、みちを はしる のりもの。なあに？", "くるま", "タイヤが4つの のりものは くるまだよ。"],
    ["せんろを はしって、たくさんの ひとを はこぶ のりもの。なあに？", "でんしゃ", "せんろを はしる のりものは でんしゃだよ。"],
    ["あさに おきて、よるに ねむる。1にちの さいしょの じかん。なあに？", "あさ", "1にちの さいしょは あさだよ。"],
    ["たいようが しずんで、くらくなる じかん。なあに？", "よる", "くらくなる じかんは よるだよ。"],
    ["さむくて、ゆきが ふる きせつ。なあに？", "ふゆ", "ゆきが ふる さむい きせつは ふゆだよ。"],
    ["あつくて、うみに いきたくなる きせつ。なあに？", "なつ", "あつくて うみに いきたい きせつは なつだよ。"],
    ["3つの かどが ある かたち。なあに？", "さんかく", "かどが 3つの かたちは さんかくだよ。"],
    ["4つの かどが ある かたち。なあに？", "しかく", "かどが 4つの かたちは しかくだよ。"],
    ["あめの ひに さして、ぬれないように する どうぐ。なあに？", "かさ", "あめの ひに つかう どうぐは かさだよ。"],
    ["じを かくときに つかう、けずると とがる どうぐ。なあに？", "えんぴつ", "けずって つかう どうぐは えんぴつだよ。"],
    ["まちがえたときに つかう、けすための どうぐ。なあに？", "けしごむ", "けすための どうぐは けしごむだよ。"],
    ["あさごはん、ひるごはんの あとに たべる、3ばんめの ごはん。なあに？", "ばんごはん", "3ばんめの ごはんは ばんごはんだよ。"],
    ["あきに はっぱが あかや きいろに かわること。なあに？", "もみじ", "はっぱが いろづくことを もみじと いうよ。"],
    ["はるに さく、ピンクいろの きれいな はな。にほんで ゆうめい。なあに？", "さくら", "はるに さく ピンクの はなは さくらだよ。"],
  ];

  nazonazoBase.forEach(t => {
    nazonazo.push({
      genre: "なぞなぞ",
      question: t[0],
      answer: t[1],
      explanation: t[2],
    });
  });

  [
    ...generateRiddleQuestions(5950, 3, 8),
  ].forEach(q => {
    nazonazo.push({
      genre: "なぞなぞ",
      question: q.question,
      answer: q.answer,
      explanation: q.explanation,
    });
  });

  // ====================
  // おかね（かいものの たしざん・おつり）
  // ====================
  const okaneBase: [string, string, string][] = [
    ["60円の あめと 30円の ガムを かいます。あわせて いくら？", "90円", "60円と 30円で 90円だよ。"],
    ["100円の ジュースと 50円の おかしを かいます。あわせて いくら？", "150円", "100円と 50円で 150円だよ。"],
    ["1円玉が 5まい。あわせて いくら？", "5円", "1円が 5まいで 5円だよ。"],
    ["5円玉が 4まい。あわせて いくら？", "20円", "5円が 4まいで 20円だよ。"],
    ["50円玉が 3まい あります。あわせて いくら？", "150円", "50円が 3まいで 150円だよ。"],
    ["100円玉が 2まいと 10円玉が 3まい。あわせて いくら？", "230円", "100円が2まいと 10円が3まいで 230円だよ。"],
    ["10円玉が 3まいと 5円玉が 2まい。あわせて いくら？", "40円", "10円が3まいと 5円が2まいで 40円だよ。"],
    ["10円玉が 8まい。あわせて いくら？", "80円", "10円が 8まいで 80円だよ。"],
    ["30円の えんぴつと 40円の けしごむを かいます。あわせて いくら？", "70円", "30円と 40円で 70円だよ。"],
    ["500円玉と 100円玉。あわせて いくら？", "600円", "500円と 100円で 600円だよ。"],
    ["70円の おかしを 2つ かいます。あわせて いくら？", "140円", "70円が 2つで 140円だよ。"],
    ["20円の ラムネと 30円の ふうせんを かいます。あわせて いくら？", "50円", "20円と 30円で 50円だよ。"],
    ["100円玉が 3まい。あわせて いくら？", "300円", "100円が 3まいで 300円だよ。"],
    ["90円の ノートと 60円の シールを かいます。あわせて いくら？", "150円", "90円と 60円で 150円だよ。"],
    ["50円玉が 4まい。あわせて いくら？", "200円", "50円が 4まいで 200円だよ。"],
    ["50円玉が 1まいと 10円玉が 2まい。あわせて いくら？", "70円", "50円と 10円が2まいで 70円だよ。"],
    ["10円玉が 10まい。あわせて いくら？", "100円", "10円が 10まいで 100円だよ。"],
    ["40円の あめと 40円の ガムを かいます。あわせて いくら？", "80円", "40円と 40円で 80円だよ。"],
    ["100円の おりがみと 80円の クレヨンを かいます。あわせて いくら？", "180円", "100円と 80円で 180円だよ。"],
    ["100円玉が 4まい。あわせて いくら？", "400円", "100円が 4まいで 400円だよ。"],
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

  [...generateCoinSumQuestions(5100, 120), ...generateItemSumQuestions(5200, 120)].forEach(q => {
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
      for (let c = 1; c <= 6; c++) {
        if (a === b && b === c) continue;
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

  // 中級：2れつ（手前にかくれるつみきも数える）
  tsumikiShapes.push(...multiRowCubeShapes(2, 3, 4, 16, 70));
  // 上級：3れつ
  tsumikiShapes.push(...multiRowCubeShapes(3, 3, 3, 18, 50));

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
  const onajikatachi: Question[] = buildDotFigurePool(dotFiguresSize3, 3, 200, 5000).map(figure => ({
    genre: "✏️ おなじかたち",
    question: "みぎの てんを せんで むすんで、ひだりと おなじ かたちを かいてね。",
    answer: "てほんと おなじ かたちに なったかな？",
    explanation: "てんを じゅんばんに たどりながら かくと、きれいに かけるよ。",
    dotFigure: figure,
  }));

  const suiri: Question[] = generateSuiriQuestions5().map(q => ({
    genre: "すいり",
    question: q.question,
    answer: q.answer,
    explanation: q.explanation,
    difficulty: q.difficulty,
    suiriScene: q.suiriScene,
    comparePeople: q.comparePeople,
  }));

  const kokki: Question[] = generateKokkiQuestions5().map(q => ({
    genre: "こっき",
    question: q.question,
    answer: q.answer,
    explanation: q.explanation,
    difficulty: q.difficulty,
    flagKey: q.flagKey,
    flagKeys: q.flagKeys,
  }));

  // かいてん・せんたいしょう・うえ/よこから みる・けいようし（イラスト・書きこみ式）
  const kaiten: Question[] = generateKaiten(5);
  const sentaisho: Question[] = generateSentaisho(5);
  const mikata: Question[] = generateMikata(5);
  const keiyoushi: Question[] = generateKeiyoushi(5);
  const kuriagari: Question[] = generateKuriagari(5);
  const kurisagari: Question[] = generateKurisagari(5);
  const okanekeisan: Question[] = generateOkaneKeisan(5);
  const otsuri: Question[] = generateOtsuri(5);

  return { sansu, ronri, pattern, hiragana, nakamawake, kurabekko, nakamahazure, moji, nazonazo, okane, tsumiki, onajikatachi, suiri, kokki, kaiten, sentaisho, mikata, keiyoushi, kuriagari, kurisagari, okanekeisan, otsuri };
}
