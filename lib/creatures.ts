/**
 * いきものずかんのマスターデータ。
 *
 * 画像は public/game/creatures/<id>.jpg に1匹ずつ個別に用意する。
 * レア度で「ねだん（ずかん表示の価値）」と「たまごからの出やすさ」が変わる。
 */

export type Rarity = "normal" | "rare" | "super" | "legend";

export type CreatureCategory = "どうぶつ" | "さかな" | "むし" | "しょくぶつ" | "くうそう";

export interface Creature {
  id: string;
  name: string;
  category: CreatureCategory;
  rarity: Rarity;
  /** ずかんに表示する価値（わくポン換算）。レアなほど高い */
  price: number;
  /** たまごから生まれる確率の重み（大きいほど出やすい） */
  weight: number;
  description: string;
  /** 好きなごはんのアイテムID */
  favoriteFood: string;
}

export const RARITY_LABEL: Record<Rarity, string> = {
  normal: "ノーマル",
  rare: "レア",
  super: "スーパーレア",
  legend: "レジェンド",
};

export const RARITY_STARS: Record<Rarity, string> = {
  normal: "★",
  rare: "★★",
  super: "★★★",
  legend: "★★★★",
};

export const RARITY_COLOR: Record<Rarity, string> = {
  normal: "bg-gray-100 text-gray-600 border-gray-300",
  rare: "bg-sky-100 text-sky-700 border-sky-300",
  super: "bg-violet-100 text-violet-700 border-violet-300",
  legend: "bg-amber-100 text-amber-700 border-amber-400",
};

export const CREATURES: Creature[] = [
  // ---- ノーマル ----
  {
    id: "tentoumushi",
    name: "てんとうむし",
    category: "むし",
    rarity: "normal",
    price: 50,
    weight: 100,
    description: "あかい せなかに くろい みずたまもよう。はっぱの うえが だいすき。",
    favoriteFood: "ringo",
  },
  {
    id: "kingyo",
    name: "きんぎょ",
    category: "さかな",
    rarity: "normal",
    price: 50,
    weight: 100,
    description: "あかくて きれいな さかな。ゆらゆら およぐ すがたが かわいい。",
    favoriteFood: "pan",
  },
  {
    id: "himawari",
    name: "ひまわり",
    category: "しょくぶつ",
    rarity: "normal",
    price: 60,
    weight: 95,
    description: "たいようの ほうを むいて さく、おおきな きいろい はな。",
    favoriteFood: "mizu",
  },
  {
    id: "usagi",
    name: "うさぎ",
    category: "どうぶつ",
    rarity: "normal",
    price: 80,
    weight: 90,
    description: "ながい みみと、ふわふわの しろい け。ぴょんぴょん はねる。",
    favoriteFood: "ninjin",
  },
  {
    id: "chouchou",
    name: "ちょうちょ",
    category: "むし",
    rarity: "normal",
    price: 50,
    weight: 100,
    description: "しろい はねが ひらひら。おはなの みつを さがして とびまわる。",
    favoriteFood: "mizu",
  },
  // ---- レア ----
  {
    id: "kabutomushi",
    name: "カブトムシ",
    category: "むし",
    rarity: "rare",
    price: 200,
    weight: 45,
    description: "りっぱな つの ある、もりの おうさま。つやつやの からだが じまん。",
    favoriteFood: "zeri",
  },
  {
    id: "kumanomi",
    name: "クマノミ",
    category: "さかな",
    rarity: "rare",
    price: 200,
    weight: 45,
    description: "オレンジと しろの しまもよう。イソギンチャクと なかよし。",
    favoriteFood: "pan",
  },
  {
    id: "neko",
    name: "ねこ",
    category: "どうぶつ",
    rarity: "rare",
    price: 250,
    weight: 40,
    description: "きまぐれで、でも あまえんぼう。ひなたぼっこが だいすき。",
    favoriteFood: "sakana",
  },
  {
    id: "penguin",
    name: "ペンギン",
    category: "どうぶつ",
    rarity: "rare",
    price: 250,
    weight: 40,
    description: "よちよち あるく とり。およぐのは とても はやい。",
    favoriteFood: "sakana",
  },
  {
    id: "tulip",
    name: "チューリップ",
    category: "しょくぶつ",
    rarity: "rare",
    price: 180,
    weight: 45,
    description: "はるに さく、あかい はな。つぼみの かたちが かわいい。",
    favoriteFood: "mizu",
  },
  // ---- スーパーレア ----
  {
    id: "kitsune",
    name: "きつね",
    category: "どうぶつ",
    rarity: "super",
    price: 600,
    weight: 14,
    description: "ふさふさの しっぽが じまん。かしこくて、すばしっこい。",
    favoriteFood: "niku",
  },
  {
    id: "panda",
    name: "パンダ",
    category: "どうぶつ",
    rarity: "super",
    price: 700,
    weight: 12,
    description: "しろと くろの もよう。ささを たべるのが だいすき。",
    favoriteFood: "sasa",
  },
  {
    id: "jinbee",
    name: "ジンベエザメ",
    category: "さかな",
    rarity: "super",
    price: 700,
    weight: 12,
    description: "せかいで いちばん おおきな さかな。でも きせいは おだやか。",
    favoriteFood: "pan",
  },
  // ---- レジェンド（くうそう） ----
  {
    id: "unicorn",
    name: "ユニコーン",
    category: "くうそう",
    rarity: "legend",
    price: 2000,
    weight: 4,
    description: "にじいろの たてがみを もつ、でんせつの いきもの。めったに あえない。",
    favoriteFood: "cake",
  },
  {
    id: "dragon",
    name: "こドラゴン",
    category: "くうそう",
    rarity: "legend",
    price: 2500,
    weight: 3,
    description: "みどりいろの からだに おおきな つばさ。ほのおは まだ はけない。",
    favoriteFood: "niku",
  },
  {
    id: "phoenix",
    name: "フェニックス",
    category: "くうそう",
    rarity: "legend",
    price: 3000,
    weight: 2,
    description: "ほのおの ように かがやく はねを もつ、でんせつの とり。",
    favoriteFood: "cake",
  },
];

export function creatureById(id: string): Creature | undefined {
  return CREATURES.find((c) => c.id === id);
}

/* ===== 進化（5段階） ===== */

/** 各段階になるレベル（段階1は Lv1 から） */
export const STAGE_LEVELS = [1, 3, 5, 8, 12];

export function stageOfLevel(level: number): number {
  let stage = 1;
  STAGE_LEVELS.forEach((lv, i) => {
    if (level >= lv) stage = i + 1;
  });
  return stage;
}

/** カテゴリ別の段階名（植物だけ芽生え〜満開） */
export const STAGE_NAMES: Record<CreatureCategory, string[]> = {
  どうぶつ: ["あかちゃん", "こども", "わかもの", "おとな", "かんぜんたい"],
  さかな: ["あかちゃん", "こども", "わかもの", "おとな", "かんぜんたい"],
  むし: ["あかちゃん", "こども", "わかもの", "おとな", "かんぜんたい"],
  くうそう: ["あかちゃん", "こども", "わかもの", "おとな", "かんぜんたい"],
  しょくぶつ: ["めばえ", "わかば", "つぼみ", "ひらきかけ", "まんかい"],
};

export function stageName(category: CreatureCategory, stage: number): string {
  return STAGE_NAMES[category][stage - 1];
}

/**
 * 段階ごとの画像パス。
 * 段階1と段階5は専用画像（_s1 / _s5）、段階2〜4は通常画像を大きさで見分ける。
 */
export function creatureImageSrc(id: string, stage: number): string {
  if (stage <= 1) return `/game/creatures/${id}_s1.jpg`;
  if (stage >= 5) return `/game/creatures/${id}_s5.jpg`;
  return `/game/creatures/${id}.jpg`;
}

/** たまごから生まれる1匹を、レア度の重みで抽選する */
export function drawCreature(rng: () => number = Math.random): Creature {
  const total = CREATURES.reduce((s, c) => s + c.weight, 0);
  let r = rng() * total;
  for (const c of CREATURES) {
    r -= c.weight;
    if (r <= 0) return c;
  }
  return CREATURES[0];
}
