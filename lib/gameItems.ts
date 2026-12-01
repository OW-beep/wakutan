/** ショップで買える「おせわアイテム」と「すみか（備品）」のマスター */

export interface ShopItem {
  id: string;
  name: string;
  emoji: string;
  price: number;
  /** おなか回復量 */
  hungerGain: number;
  /** ごきげん回復量 */
  happyGain: number;
  description: string;
}

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: "ringo",
    name: "りんご",
    emoji: "🍎",
    price: 20,
    hungerGain: 30,
    happyGain: 5,
    description: "しゃきしゃき、あまい りんご。",
  },
  {
    id: "pan",
    name: "パン",
    emoji: "🍞",
    price: 20,
    hungerGain: 30,
    happyGain: 5,
    description: "ふわふわの パン。さかなも よろこぶ。",
  },
  {
    id: "ninjin",
    name: "にんじん",
    emoji: "🥕",
    price: 25,
    hungerGain: 35,
    happyGain: 5,
    description: "あまくて おいしい にんじん。",
  },
  {
    id: "sakana",
    name: "おさかな",
    emoji: "🐟",
    price: 30,
    hungerGain: 40,
    happyGain: 8,
    description: "しんせんな おさかな。",
  },
  {
    id: "niku",
    name: "おにく",
    emoji: "🍖",
    price: 40,
    hungerGain: 50,
    happyGain: 8,
    description: "ジューシーな おにく。",
  },
  {
    id: "sasa",
    name: "ささのは",
    emoji: "🎋",
    price: 30,
    hungerGain: 40,
    happyGain: 8,
    description: "パンダが だいすきな ささのは。",
  },
  {
    id: "zeri",
    name: "くだものゼリー",
    emoji: "🍮",
    price: 35,
    hungerGain: 35,
    happyGain: 12,
    description: "むしが だいすきな、あまい ゼリー。",
  },
  {
    id: "cake",
    name: "ケーキ",
    emoji: "🍰",
    price: 60,
    hungerGain: 50,
    happyGain: 20,
    description: "とくべつな ひの ごちそう。",
  },
];

export function itemById(id: string): ShopItem | undefined {
  return SHOP_ITEMS.find((i) => i.id === id);
}

/** ふしぎなたまご（ショップ購入分）の値段 */
export const SHOP_EGG_PRICE = 300;

/* ===== すみか（備品）: カテゴリごとに実生活に即した飼育設備 ===== */

import type { CreatureCategory } from "@/lib/creatures";

export interface Habitat {
  id: string;
  name: string;
  emoji: string;
  price: number;
  category: CreatureCategory;
  description: string;
}

export const HABITATS: Habitat[] = [
  {
    id: "habitat-plant",
    name: "うえきばち",
    emoji: "🪴",
    price: 100,
    category: "しょくぶつ",
    description: "しょくぶつを そだてる ばしょ。ひなたに おこう。",
  },
  {
    id: "habitat-bug",
    name: "むしかご",
    emoji: "🧺",
    price: 150,
    category: "むし",
    description: "むしが にげない、あみの ついた かご。",
  },
  {
    id: "habitat-animal",
    name: "ペットハウス",
    emoji: "🏠",
    price: 200,
    category: "どうぶつ",
    description: "どうぶつの おうち。ふわふわ ベッドつき。",
  },
  {
    id: "habitat-fish",
    name: "すいそうセット",
    emoji: "🐠",
    price: 300,
    category: "さかな",
    description: "さかなには すいそうが ひつよう。ぶくぶく（エアポンプ）つき。",
  },
  {
    id: "habitat-fantasy",
    name: "にじのすみか",
    emoji: "🌈",
    price: 500,
    category: "くうそう",
    description: "くうそうの いきものが すむ、ふしぎな ばしょ。",
  },
];

export function habitatForCategory(category: CreatureCategory): Habitat {
  return HABITATS.find((h) => h.category === category)!;
}

/** おへや拡張（なかま上限+2）の値段。広げるたびに上がる */
export function capacityPrice(currentCapacity: number): number {
  const expansions = Math.max(0, (currentCapacity - 3) / 2);
  return 250 * (expansions + 1);
}

export const INITIAL_CAPACITY = 3;
