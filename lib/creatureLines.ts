/**
 * いきものの「きぶん」と セリフ。
 * おなか・ごきげんのステータスから今のきぶんを判定し、
 * 顔アイコンとセリフを選ぶ。セリフは一定時間ごとに切り替わる想定で、
 * tick（何回切り替わったか）と個体ごとのずらしで選ぶ。
 */
import type { OwnedCreature } from "./gameState";
import { creatureById } from "./creatures";

export type Mood = "happy" | "ok" | "hungry" | "sad";

export function moodOf(c: OwnedCreature): Mood {
  if (c.hunger < 35) return "hungry";
  const min = Math.min(c.hunger, c.happy);
  if (min >= 70) return "happy";
  if (min >= 40) return "ok";
  return "sad";
}

export const MOOD_FACE: Record<Mood, string> = {
  happy: "😊",
  ok: "🙂",
  hungry: "🥺",
  sad: "😢",
};

const LINES_HAPPY = [
  "きょうも たのしい！",
  "いっしょに あそぼう！",
  "げんき いっぱい！",
  "だいすき！",
  "もっと あそびたいな",
  "きょうは いいひ だね",
];

const LINES_OK = [
  "こんにちは！",
  "なにして あそぶ？",
  "のんびり してるよ",
  "クイズ やろうよ",
  "きょうも よろしくね",
  "いい てんき だね",
];

const LINES_HUNGRY = [
  "おなか すいた…",
  "ごはん たべたいな",
  "なにか たべたい…",
  "おなか グーグー…",
];

const LINES_THIRSTY = [
  "おみず ほしいな…",
  "のど かわいた…",
  "おみず くれると うれしいな",
];

const LINES_SAD = [
  "げんき ない…",
  "さみしいな…",
  "なでなで して…",
  "そばに いて…",
];

/** 今のステータスに合ったセリフを1つ返す。tick が変わるたびに別のセリフになる */
export function lineFor(c: OwnedCreature, tick: number): string {
  const mood = moodOf(c);
  const sp = creatureById(c.speciesId);
  const isPlant = sp?.category === "しょくぶつ";
  const pool =
    mood === "happy"
      ? LINES_HAPPY
      : mood === "ok"
        ? LINES_OK
        : mood === "sad"
          ? LINES_SAD
          : isPlant
            ? LINES_THIRSTY
            : LINES_HUNGRY;
  const seed = [...c.uid].reduce((s, ch) => s + ch.charCodeAt(0), 0);
  return pool[(seed + tick) % pool.length];
}
