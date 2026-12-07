import { useSyncExternalStore } from "react";

/**
 * ゲームモード「いきものといっしょ」の保存データ。
 *
 * わくたんの方針に合わせて、ペナルティのない設計にしている:
 * - ステータスは下がっても、いきものが病気になったり消えたりはしない
 * - 「連続記録」や期限で急かす表示はしない（たまごは1日1個まで、という上限だけ）
 *
 * 保存先は端末の localStorage（ログイン不要で遊べる）。
 */

const KEY = "wakutan:game-state-v1";

export interface OwnedCreature {
  uid: string;
  speciesId: string;
  /** 自分でつけた名前（未設定なら種類名で表示） */
  name?: string;
  /** レベル（1から） */
  level: number;
  /** 経験値（レベル内） */
  exp: number;
  /** おなか 0-100 */
  hunger: number;
  /** ごきげん 0-100 */
  happy: number;
  /** なかよし度（お世話した回数の累計） */
  careCount: number;
  bornAt: string;
  /** 最後にステータスを計算した時刻（ISO） */
  lastSeenAt: string;
}

export interface GameState {
  coins: number;
  creatures: OwnedCreature[];
  /** まだ孵していない たまごの数 */
  eggs: number;
  /** 今日すでに「10問クリアのたまご」を受け取った日付（YYYY-MM-DD） */
  eggClaimedDate: string | null;
  /** アイテム在庫 { itemId: 個数 } */
  items: Record<string, number>;
  /** いっしょに暮らせる なかまの上限（おへや拡張で増える） */
  capacity: number;
  /** 買った すみか（備品）のID一覧 */
  habitats: string[];
  /** 今日出題した問題のキー（同じ日に同じ問題を出しすぎないため） */
  questionLog: { date: string; keys: string[] };
  totalRounds: number;
  totalCorrect: number;
}

export const EMPTY_STATE: GameState = {
  coins: 0,
  creatures: [],
  eggs: 0,
  eggClaimedDate: null,
  items: {},
  capacity: 3,
  habitats: [],
  questionLog: { date: "", keys: [] },
  totalRounds: 0,
  totalCorrect: 0,
};

type Listener = () => void;
const listeners = new Set<Listener>();

function notify() {
  listeners.forEach((l) => l());
}

export function todayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

function readState(): GameState {
  if (typeof window === "undefined") return EMPTY_STATE;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return EMPTY_STATE;
    return { ...EMPTY_STATE, ...parsed };
  } catch {
    return EMPTY_STATE;
  }
}

let cache: GameState = readState();

function writeState(next: GameState) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // 容量オーバー等でも致命的ではないので握りつぶす
  }
  notify();
}

function subscribe(cb: Listener): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot(): GameState {
  return cache;
}

function getServerSnapshot(): GameState {
  return EMPTY_STATE;
}

export function useGameState(): GameState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function updateGame(mutator: (s: GameState) => GameState): void {
  writeState(mutator(readState()));
}

/** 今日すでに出題した問題のキー一覧（日付が変わっていたら空） */
export function askedKeysToday(): string[] {
  const s = readState();
  return s.questionLog.date === todayStr() ? s.questionLog.keys : [];
}

/** 出題した問題のキーを今日の記録に追加する（同じ日の かぶり防止） */
export function recordAskedQuestions(keys: string[]): void {
  updateGame((s) => {
    const today = todayStr();
    const merged = s.questionLog.date === today ? [...s.questionLog.keys] : [];
    for (const k of keys) {
      if (!merged.includes(k)) merged.push(k);
    }
    return { ...s, questionLog: { date: today, keys: merged.slice(-300) } };
  });
}

/** レベルアップに必要な経験値（レベルが上がるほど少しずつ増える） */
export function expForNextLevel(level: number): number {
  return 30 + (level - 1) * 20;
}

function applyExp(c: OwnedCreature, gained: number): OwnedCreature {
  let { level, exp } = c;
  exp += gained;
  while (exp >= expForNextLevel(level)) {
    exp -= expForNextLevel(level);
    level += 1;
  }
  return { ...c, level, exp };
}

/**
 * 時間経過で おなか・ごきげん をゆるやかに下げる（読み込み時に1回だけ計算）。
 * 下限は20まで。病気・消失などのペナルティは一切ない。
 */
export function settleCreature(c: OwnedCreature, now = new Date()): OwnedCreature {
  const last = new Date(c.lastSeenAt).getTime();
  if (Number.isNaN(last)) return { ...c, lastSeenAt: now.toISOString() };
  const hours = Math.max(0, (now.getTime() - last) / 3_600_000);
  if (hours < 0.5) return c;
  const hunger = Math.max(20, Math.round(c.hunger - hours * 3));
  const happy = Math.max(20, Math.round(c.happy - hours * 2));
  return { ...c, hunger, happy, lastSeenAt: now.toISOString() };
}

/** 1ラウンド（10問）まるごとの報酬。1問ごとではなく、正解数に応じた合計をまとめて渡す */
export function roundReward(correctCount: number): number {
  if (correctCount >= 10) return 150;
  if (correctCount === 9) return 100;
  if (correctCount >= 7) return 70;
  if (correctCount >= 5) return 50;
  if (correctCount >= 3) return 30;
  if (correctCount >= 1) return 15;
  return 5; // さいごまで がんばったごほうび
}

/** クイズ1ラウンド（10問）の結果を反映する。戻り値: 獲得わくポンと、今日のたまごを受け取れたか */
export function finishRound(correctCount: number): { coinsGained: number; eggGained: boolean } {
  const coinsGained = roundReward(correctCount);
  let eggGained = false;
  updateGame((s) => {
    const today = todayStr();
    eggGained = s.eggClaimedDate !== today;
    return {
      ...s,
      coins: s.coins + coinsGained,
      eggs: eggGained ? s.eggs + 1 : s.eggs,
      eggClaimedDate: eggGained ? today : s.eggClaimedDate,
      totalRounds: s.totalRounds + 1,
      totalCorrect: s.totalCorrect + correctCount,
      // クイズをがんばると、みんな少し経験値が入る
      creatures: s.creatures.map((c) => applyExp(settleCreature(c), correctCount)),
    };
  });
  return { coinsGained, eggGained };
}

/** たまごを1つ孵化させて、いきものを仲間にする */
export function hatchEgg(speciesId: string): OwnedCreature | null {
  let created: OwnedCreature | null = null;
  updateGame((s) => {
    if (s.eggs <= 0) return s;
    const now = new Date().toISOString();
    created = {
      uid: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      speciesId,
      level: 1,
      exp: 0,
      hunger: 80,
      happy: 80,
      careCount: 0,
      bornAt: now,
      lastSeenAt: now,
    };
    return { ...s, eggs: s.eggs - 1, creatures: [...s.creatures, created] };
  });
  return created;
}

/** いきものに名前をつける（空にすると種類名に戻る） */
export function renameCreature(uid: string, name: string): void {
  const trimmed = name.trim().slice(0, 12);
  updateGame((s) => ({
    ...s,
    creatures: s.creatures.map((c) =>
      c.uid === uid ? { ...c, name: trimmed === "" ? undefined : trimmed } : c
    ),
  }));
}

/** アイテムを買う。わくポンが足りなければ false */
export function buyItem(itemId: string, price: number): boolean {
  let ok = false;
  updateGame((s) => {
    if (s.coins < price) return s;
    ok = true;
    return {
      ...s,
      coins: s.coins - price,
      items: { ...s.items, [itemId]: (s.items[itemId] ?? 0) + 1 },
    };
  });
  return ok;
}

/** ふしぎなたまごを買う */
export function buyEgg(price: number): boolean {
  let ok = false;
  updateGame((s) => {
    if (s.coins < price) return s;
    ok = true;
    return { ...s, coins: s.coins - price, eggs: s.eggs + 1 };
  });
  return ok;
}

/** すみか（備品）を買う。すでに持っている・わくポン不足なら false */
export function buyHabitat(habitatId: string, price: number): boolean {
  let ok = false;
  updateGame((s) => {
    if (s.coins < price || s.habitats.includes(habitatId)) return s;
    ok = true;
    return { ...s, coins: s.coins - price, habitats: [...s.habitats, habitatId] };
  });
  return ok;
}

/** おへやを広げて、なかまの上限を+2する */
export function buyCapacity(price: number): boolean {
  let ok = false;
  updateGame((s) => {
    if (s.coins < price) return s;
    ok = true;
    return { ...s, coins: s.coins - price, capacity: s.capacity + 2 };
  });
  return ok;
}

/** ごはんをあげる（アイテムを1つ消費）。好きなごはんだと ごきげんも大きく上がる */
export function feedCreature(
  uid: string,
  itemId: string,
  hungerGain: number,
  happyGain: number,
  isFavorite: boolean
): boolean {
  let ok = false;
  updateGame((s) => {
    if ((s.items[itemId] ?? 0) <= 0) return s;
    ok = true;
    return {
      ...s,
      items: { ...s.items, [itemId]: s.items[itemId] - 1 },
      creatures: s.creatures.map((c) => {
        if (c.uid !== uid) return c;
        const fed = {
          ...settleCreature(c),
          hunger: Math.min(100, c.hunger + hungerGain),
          happy: Math.min(100, c.happy + happyGain + (isFavorite ? 10 : 0)),
          careCount: c.careCount + 1,
          lastSeenAt: new Date().toISOString(),
        };
        return applyExp(fed, isFavorite ? 12 : 8);
      }),
    };
  });
  return ok;
}

/** いっしょにあそぶ（アイテム不要・何度でも）。ごきげんと経験値が上がる */
export function playWithCreature(uid: string): void {
  updateGame((s) => ({
    ...s,
    creatures: s.creatures.map((c) => {
      if (c.uid !== uid) return c;
      const played = {
        ...settleCreature(c),
        happy: Math.min(100, c.happy + 12),
        careCount: c.careCount + 1,
        lastSeenAt: new Date().toISOString(),
      };
      return applyExp(played, 6);
    }),
  }));
}

/** おみずをあげる（植物用・アイテム不要） */
export function waterCreature(uid: string): void {
  updateGame((s) => ({
    ...s,
    creatures: s.creatures.map((c) => {
      if (c.uid !== uid) return c;
      const watered = {
        ...settleCreature(c),
        hunger: Math.min(100, c.hunger + 25),
        happy: Math.min(100, c.happy + 6),
        careCount: c.careCount + 1,
        lastSeenAt: new Date().toISOString(),
      };
      return applyExp(watered, 8);
    }),
  }));
}
