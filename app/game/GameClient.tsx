"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  CREATURES,
  RARITY_COLOR,
  RARITY_LABEL,
  RARITY_STARS,
  creatureById,
  creatureImageSrc,
  drawCreature,
  stageName,
  stageOfLevel,
  STAGE_LEVELS,
  type Creature,
} from "@/lib/creatures";
import { SHOP_ITEMS, SHOP_EGG_PRICE, HABITATS, capacityPrice, habitatForCategory, itemById } from "@/lib/gameItems";
import {
  useGameState,
  updateGame,
  settleCreature,
  finishRound,
  hatchEgg,
  buyItem,
  buyEgg,
  buyHabitat,
  buyCapacity,
  feedCreature,
  playWithCreature,
  waterCreature,
  renameCreature,
  expForNextLevel,
  todayStr,
  askedKeysToday,
  recordAskedQuestions,
  type OwnedCreature,
} from "@/lib/gameState";
import { generateRound, type GameQuestion } from "@/lib/gameQuestions";
import { moodOf, MOOD_FACE, lineFor } from "@/lib/creatureLines";

type Tab = "home" | "quiz" | "zukan" | "shop";

/** カテゴリ別の「生きている」動き（globals.css の wt-motion-* クラス） */
function motionClass(category: Creature["category"]): string {
  switch (category) {
    case "さかな":
      return "wt-motion-swim";
    case "むし":
      return "wt-motion-flutter";
    case "しょくぶつ":
      return "wt-motion-sway";
    default:
      return "wt-motion-bob";
  }
}

function StatusBar({ label, emoji, value, color }: { label: string; emoji: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm w-20 shrink-0">
        {emoji} {label}
      </span>
      <div className="flex-1 h-3.5 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${value}%` }} />
      </div>
      <span className="text-xs text-gray-500 w-8 text-right">{value}</span>
    </div>
  );
}

function RarityBadge({ rarity }: { rarity: Creature["rarity"] }) {
  return (
    <span className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full border ${RARITY_COLOR[rarity]}`}>
      {RARITY_STARS[rarity]} {RARITY_LABEL[rarity]}
    </span>
  );
}

export default function GameClient() {
  const state = useGameState();
  const [tab, setTab] = useState<Tab>("home");
  const [quizInProgress, setQuizInProgress] = useState(false);
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [zukanId, setZukanId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [hatched, setHatched] = useState<{ sp: Creature; uid: string } | null>(null);
  const [hatchName, setHatchName] = useState("");
  const [hatching, setHatching] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 開いたときに、時間経過ぶんのステータスを反映する
  useEffect(() => {
    updateGame((s) => ({ ...s, creatures: s.creatures.map((c) => settleCreature(c)) }));
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  };

  const selected = state.creatures.find((c) => c.uid === selectedUid) ?? null;
  const eggAvailableToday = state.eggClaimedDate !== todayStr();
  const ownedSpecies = useMemo(
    () => new Set(state.creatures.map((c) => c.speciesId)),
    [state.creatures]
  );

  const doHatch = () => {
    if (state.eggs <= 0 || hatching) return;
    if (state.creatures.length >= state.capacity) {
      showToast("おへやが いっぱい！おみせで おへやを ひろげよう");
      return;
    }
    setHatching(true);
    const species = drawCreature();
    setTimeout(() => {
      const created = hatchEgg(species.id);
      setHatching(false);
      if (created) {
        setHatchName("");
        setHatched({ sp: species, uid: created.uid });
      }
    }, 1600);
  };

  return (
    <div className="max-w-md mx-auto px-4 pb-28">
      {/* ヘッダー：わくポンと たまご */}
      <div className="sticky top-0 z-30 -mx-4 px-4 py-2 bg-yellow-50/95 backdrop-blur flex items-center gap-2">
        <div className="flex items-center gap-1.5 bg-white rounded-full shadow px-3.5 py-1.5 font-extrabold text-amber-600 text-lg">
          🌟 {state.coins}
          <span className="text-xs font-bold text-gray-400">わくポン</span>
        </div>
        <div className="flex items-center gap-1.5 bg-white rounded-full shadow px-3.5 py-1.5 font-bold text-gray-600">
          🥚 × {state.eggs}
        </div>
        <button
          onClick={() => setTab("home")}
          aria-label="ホームへ"
          className="bg-white rounded-full shadow px-2.5 py-1.5 text-lg leading-none active:scale-95 transition"
        >
          🏠
        </button>
        <button
          onClick={() => setTab("shop")}
          aria-label="おみせへ"
          className="bg-white rounded-full shadow px-2.5 py-1.5 text-lg leading-none active:scale-95 transition"
        >
          🛒
        </button>
        <div className="ml-auto text-xs font-bold text-gray-500 text-right">
          なかま {state.creatures.length}/{state.capacity}
          <br />
          ずかん {ownedSpecies.size}/{CREATURES.length}
        </div>
      </div>

      {tab === "home" && (
        <HomeTab
          state={state}
          eggAvailableToday={eggAvailableToday}
          hatching={hatching}
          onHatch={doHatch}
          onSelect={(uid) => setSelectedUid(uid)}
          onGoQuiz={() => setTab("quiz")}
        />
      )}

      {/* クイズは途中でも他タブへ行って戻れるよう、常にマウントして状態を保持する */}
      <div className={tab === "quiz" ? "" : "hidden"}>
        <QuizTab
          eggAvailableToday={eggAvailableToday}
          hasCreatures={state.creatures.length > 0}
          onFinish={(correct) => finishRound(correct)}
          onNavigate={(t) => setTab(t)}
          onProgressChange={setQuizInProgress}
        />
      </div>

      {tab === "zukan" && (
        <section className="mt-4">
          <h2 className="text-2xl font-extrabold mb-1">📖 いきものずかん</h2>
          <p className="text-sm text-gray-500 mb-4">
            あつめた いきものは {ownedSpecies.size} しゅるい。レアな いきものほど ねだんが たかいよ。
          </p>
          <NavButtons current="zukan" onNavigate={setTab} />
          <div className="grid grid-cols-2 gap-3">
            {CREATURES.map((c) => {
              const owned = ownedSpecies.has(c.id);
              const count = state.creatures.filter((x) => x.speciesId === c.id).length;
              return (
                <button
                  key={c.id}
                  onClick={() => owned && setZukanId(c.id)}
                  className="bg-white rounded-3xl shadow p-3 text-left active:scale-[0.98] transition"
                >
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#FFF9EC]">
                    {owned ? (
                      <div className={`absolute inset-0 ${motionClass(c.category)}`}>
                        <Image
                          src={`/game/creatures/${c.id}.jpg`}
                          alt={c.name}
                          fill
                          sizes="200px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <Image
                        src={`/game/creatures/${c.id}.jpg`}
                        alt="まだ あっていない いきもの"
                        fill
                        sizes="200px"
                        className="object-cover grayscale brightness-[0.35] contrast-75"
                      />
                    )}
                    {count > 1 && (
                      <span className="absolute top-1.5 right-1.5 bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                        ×{count}
                      </span>
                    )}
                  </div>
                  <div className="mt-2 font-extrabold">{owned ? c.name : "？？？"}</div>
                  <div className="mt-1 flex items-center justify-between">
                    <RarityBadge rarity={c.rarity} />
                    <span className="text-xs font-bold text-amber-600">🌟{c.price}</span>
                  </div>
                  <div className="text-[11px] text-gray-400 mt-1">{c.category}</div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {tab === "shop" && (
        <section className="mt-4">
          <h2 className="text-2xl font-extrabold mb-1">🛒 おみせ</h2>
          <p className="text-sm text-gray-500 mb-4">クイズで あつめた わくポンで、すみかや ごはんが かえるよ。</p>
          <NavButtons current="shop" onNavigate={setTab} />

          {/* すみか（備品） */}
          <h3 className="font-extrabold mb-2">🏠 すみか（そだてる ばしょ）</h3>
          <div className="space-y-2.5 mb-5">
            {HABITATS.map((h) => {
              const ownedHab = state.habitats.includes(h.id);
              return (
                <div key={h.id} className="bg-white rounded-3xl shadow p-4 flex items-center gap-3">
                  <div className="text-4xl">{h.emoji}</div>
                  <div className="flex-1">
                    <div className="font-extrabold">
                      {h.name} <span className="text-xs font-bold text-gray-400">（{h.category}用）</span>
                    </div>
                    <div className="text-xs text-gray-500">{h.description}</div>
                    {!ownedHab && <div className="font-extrabold text-amber-600">🌟 {h.price}</div>}
                  </div>
                  {ownedHab ? (
                    <span className="bg-emerald-100 text-emerald-700 font-extrabold px-4 py-3 rounded-2xl text-sm">もっている</span>
                  ) : (
                    <button
                      onClick={() => (buyHabitat(h.id, h.price) ? showToast(`${h.name}を かったよ！`) : showToast("わくポンが たりないみたい"))}
                      className="bg-orange-500 text-white font-extrabold px-4 py-3 rounded-2xl shadow active:scale-95 transition disabled:bg-gray-300"
                      disabled={state.coins < h.price}
                    >
                      かう
                    </button>
                  )}
                </div>
              );
            })}

            {/* おへや拡張 */}
            <div className="bg-white rounded-3xl shadow p-4 flex items-center gap-3">
              <div className="text-4xl">🔨</div>
              <div className="flex-1">
                <div className="font-extrabold">おへやを ひろげる</div>
                <div className="text-xs text-gray-500">
                  いっしょに くらせる なかまが 2ひき ふえる（いま {state.creatures.length}/{state.capacity}）
                </div>
                <div className="font-extrabold text-amber-600">🌟 {capacityPrice(state.capacity)}</div>
              </div>
              <button
                onClick={() =>
                  buyCapacity(capacityPrice(state.capacity))
                    ? showToast("おへやが ひろくなったよ！")
                    : showToast("わくポンが たりないみたい")
                }
                className="bg-orange-500 text-white font-extrabold px-4 py-3 rounded-2xl shadow active:scale-95 transition disabled:bg-gray-300"
                disabled={state.coins < capacityPrice(state.capacity)}
              >
                ひろげる
              </button>
            </div>
          </div>

          <h3 className="font-extrabold mb-2">🥚 たまご</h3>

          <div className="bg-white rounded-3xl shadow p-4 mb-4 flex items-center gap-3">
            <Image src="/game/egg.jpg" alt="ふしぎな たまご" width={72} height={72} className="rounded-2xl" />
            <div className="flex-1">
              <div className="font-extrabold">ふしぎな たまご</div>
              <div className="text-xs text-gray-500">なにが うまれるかは おたのしみ。レアが でることも！</div>
              <div className="font-extrabold text-amber-600">🌟 {SHOP_EGG_PRICE}</div>
            </div>
            <button
              onClick={() => (buyEgg(SHOP_EGG_PRICE) ? showToast("たまごを かったよ！ホームで あたためよう") : showToast("わくポンが たりないみたい"))}
              className="bg-orange-500 text-white font-extrabold px-4 py-3 rounded-2xl shadow active:scale-95 transition disabled:bg-gray-300"
              disabled={state.coins < SHOP_EGG_PRICE}
            >
              かう
            </button>
          </div>

          <h3 className="font-extrabold mb-2 mt-5">🍚 ごはん・おせわアイテム</h3>
          <div className="grid grid-cols-2 gap-3">
            {SHOP_ITEMS.map((item) => {
              const stock = state.items[item.id] ?? 0;
              return (
                <div key={item.id} className="bg-white rounded-3xl shadow p-4">
                  <div className="text-4xl mb-1">{item.emoji}</div>
                  <div className="font-extrabold">{item.name}</div>
                  <div className="text-xs text-gray-500 min-h-8">{item.description}</div>
                  <div className="text-xs text-gray-400">
                    おなか＋{item.hungerGain} / ごきげん＋{item.happyGain}
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-extrabold text-amber-600">🌟{item.price}</span>
                    <span className="text-xs text-gray-400">もっている: {stock}</span>
                  </div>
                  <button
                    onClick={() => (buyItem(item.id, item.price) ? showToast(`${item.name}を かったよ`) : showToast("わくポンが たりないみたい"))}
                    className="mt-2 w-full bg-orange-500 text-white font-extrabold py-2.5 rounded-2xl shadow active:scale-95 transition disabled:bg-gray-300"
                    disabled={state.coins < item.price}
                  >
                    かう
                  </button>
                </div>
              );
            })}
          </div>
          <div className="mt-5">
            <NavButtons current="shop" onNavigate={setTab} />
          </div>
        </section>
      )}

      {/* 下部タブバー（スマホ用） */}
      <nav className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t shadow-[0_-2px_10px_rgba(0,0,0,0.06)]">
        <div className="max-w-md mx-auto grid grid-cols-4">
          {(
            [
              ["home", "🏠", "ホーム"],
              ["quiz", "✏️", "クイズ"],
              ["zukan", "📖", "ずかん"],
              ["shop", "🛒", "おみせ"],
            ] as [Tab, string, string][]
          ).map(([t, emoji, label]) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`py-2.5 flex flex-col items-center gap-0.5 text-xs font-extrabold relative ${
                tab === t ? "text-orange-600" : "text-gray-400"
              }`}
            >
              <span className="text-2xl leading-none">{emoji}</span>
              {label}
              {t === "quiz" && quizInProgress && tab !== "quiz" && (
                <span className="absolute top-1 right-1/2 translate-x-6 bg-rose-500 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-full">
                  とちゅう
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* いきもの詳細モーダル */}
      {selected && (
        <CreatureModal
          owned={selected}
          onClose={() => setSelectedUid(null)}
          items={state.items}
          habitats={state.habitats}
          onGoShop={() => {
            setSelectedUid(null);
            setTab("shop");
          }}
          onGoHome={() => {
            setSelectedUid(null);
            setTab("home");
          }}
          showToast={showToast}
        />
      )}

      {/* ずかん詳細モーダル */}
      {zukanId && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-4" onClick={() => setZukanId(null)}>
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 wt-pop-in" onClick={(e) => e.stopPropagation()}>
            {(() => {
              const c = creatureById(zukanId)!;
              return (
                <>
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#FFF9EC] mb-3">
                    <Image src={`/game/creatures/${c.id}.jpg`} alt={c.name} fill sizes="400px" className="object-cover" />
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xl font-extrabold">{c.name}</span>
                    <RarityBadge rarity={c.rarity} />
                  </div>
                  <p className="text-sm text-gray-600 mt-2 leading-6">{c.description}</p>
                  <p className="text-sm font-bold text-amber-600 mt-2">
                    ねだん: 🌟{c.price}（{RARITY_LABEL[c.rarity]}）
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    しゅるい: {c.category} ／ すきな ごはん: {itemById(c.favoriteFood)?.name ?? "りんご"}
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setZukanId(null);
                        setTab("home");
                      }}
                      className="bg-orange-500 text-white font-extrabold py-3 rounded-2xl shadow active:scale-95 transition"
                    >
                      🏠 ホームへ
                    </button>
                    <button
                      onClick={() => {
                        setZukanId(null);
                        setTab("shop");
                      }}
                      className="bg-white border-2 border-orange-200 text-orange-700 font-extrabold py-3 rounded-2xl active:scale-95 transition"
                    >
                      🛒 おみせへ
                    </button>
                  </div>
                  <button onClick={() => setZukanId(null)} className="mt-2 w-full bg-gray-100 font-extrabold py-3 rounded-2xl">
                    とじる
                  </button>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* 孵化演出 */}
      {hatched && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center wt-pop-in max-h-[92vh] overflow-y-auto">
            <div className="text-4xl mb-1">🎉</div>
            <div className="text-xl font-extrabold mb-3">うまれたよ！</div>
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#FFF9EC] mb-3">
              <div className={`absolute inset-0 ${motionClass(hatched.sp.category)}`}>
                <Image src={`/game/creatures/${hatched.sp.id}.jpg`} alt={hatched.sp.name} fill sizes="400px" className="object-cover" />
              </div>
            </div>
            <div className="text-2xl font-extrabold">{hatched.sp.name}</div>
            <div className="mt-1.5 flex justify-center">
              <RarityBadge rarity={hatched.sp.rarity} />
            </div>
            <p className="text-sm text-gray-600 mt-2 leading-6">{hatched.sp.description}</p>
            {!state.habitats.includes(habitatForCategory(hatched.sp.category).id) && (
              <div className="mt-3 bg-sky-50 border border-sky-200 rounded-2xl p-3 text-sm font-bold text-sky-800">
                {habitatForCategory(hatched.sp.category).emoji} この こには「
                {habitatForCategory(hatched.sp.category).name}」が ひつようだよ。
                <br />
                <span className="text-xs">おみせで すみかを かうと、いっしょに くらせるよ</span>
              </div>
            )}
            <div className="mt-4 text-left">
              <label className="text-sm font-extrabold text-gray-600" htmlFor="hatch-name">
                ✏️ なまえを つけてあげよう
              </label>
              <input
                id="hatch-name"
                value={hatchName}
                onChange={(e) => setHatchName(e.target.value)}
                placeholder={hatched.sp.name}
                maxLength={12}
                className="mt-1 w-full border-2 border-orange-200 rounded-2xl px-4 py-3 text-lg font-bold focus:outline-none focus:border-orange-400"
              />
              <p className="text-[11px] text-gray-400 mt-1">あとからでも かえられるよ（いきものの ページから）</p>
            </div>
            <button
              onClick={() => {
                if (hatchName.trim()) renameCreature(hatched.uid, hatchName);
                setHatched(null);
              }}
              className="mt-4 w-full bg-orange-500 text-white font-extrabold py-3.5 rounded-2xl shadow active:scale-95 transition"
            >
              よろしくね！
            </button>
            <button
              onClick={() => {
                if (hatchName.trim()) renameCreature(hatched.uid, hatchName);
                setHatched(null);
                setTab("shop");
              }}
              className="mt-2 w-full bg-white border-2 border-orange-200 text-orange-700 font-extrabold py-3 rounded-2xl active:scale-95 transition"
            >
              🛒 おみせを みる
            </button>
          </div>
        </div>
      )}

      {/* トースト */}
      {toast && (
        <div className="fixed left-1/2 -translate-x-1/2 bottom-24 z-50 bg-gray-800 text-white font-bold text-sm px-4 py-2.5 rounded-full shadow-lg wt-pop-in whitespace-nowrap">
          {toast}
        </div>
      )}
    </div>
  );
}

/* どこからでも ホーム・おみせへ行けるボタン */
function NavButtons({ current, onNavigate }: { current: Tab; onNavigate: (t: Tab) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3 mb-4">
      <button
        onClick={() => onNavigate("home")}
        className="bg-white border-2 border-orange-200 text-orange-700 font-extrabold py-3 rounded-2xl shadow-sm active:scale-95 transition"
      >
        🏠 ホームへ{current === "home" ? "（いまここ）" : ""}
      </button>
      <button
        onClick={() => onNavigate("shop")}
        className="bg-white border-2 border-orange-200 text-orange-700 font-extrabold py-3 rounded-2xl shadow-sm active:scale-95 transition"
      >
        🛒 おみせへ{current === "shop" ? "（いまここ）" : ""}
      </button>
    </div>
  );
}

/* ================= ホーム ================= */

function HomeTab({
  state,
  eggAvailableToday,
  hatching,
  onHatch,
  onSelect,
  onGoQuiz,
}: {
  state: ReturnType<typeof useGameState>;
  eggAvailableToday: boolean;
  hatching: boolean;
  onHatch: () => void;
  onSelect: (uid: string) => void;
  onGoQuiz: () => void;
}) {
  // セリフを定期的に切り替える
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 9000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="mt-4 space-y-4">
      {/* たまごカード */}
      <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-3xl shadow p-5 text-center">
        {state.eggs > 0 ? (
          <>
            <button onClick={onHatch} disabled={hatching} className="block mx-auto active:scale-95 transition">
              <Image
                src="/game/egg.jpg"
                alt="ふしぎな たまご"
                width={130}
                height={130}
                className={`rounded-full shadow-lg ${hatching ? "wt-egg-shake" : "wt-bounce-soft"}`}
              />
            </button>
            <div className="font-extrabold text-lg mt-2">
              {hatching ? "あれ… たまごが うごいた！" : "たまごが あるよ。タップして あたためよう！"}
            </div>
            <div className="text-xs text-gray-500">たまご × {state.eggs}</div>
          </>
        ) : (
          <>
            <div className="text-5xl mb-1">🥚</div>
            <div className="font-extrabold text-lg">きょうの たまご</div>
            <p className="text-sm text-gray-600 leading-6">
              {eggAvailableToday
                ? "クイズを 10もん とくと、たまごが 1こ もらえるよ。"
                : "きょうの たまごは もらったよ。また あした あそぼうね。"}
            </p>
            <button
              onClick={onGoQuiz}
              className="mt-3 bg-orange-500 text-white font-extrabold px-6 py-3 rounded-2xl shadow active:scale-95 transition"
            >
              ✏️ クイズに いく
            </button>
          </>
        )}
      </div>

      {/* なかま一覧 */}
      <div>
        <h2 className="text-xl font-extrabold mb-2">🌿 わたしの なかま（{state.creatures.length}/{state.capacity}）</h2>
        {state.creatures.length === 0 ? (
          <div className="bg-white rounded-3xl shadow p-5 text-center text-gray-500 leading-7">
            まだ なかまが いないよ。
            <br />
            クイズを がんばって、たまごを もらおう！
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              {state.creatures.map((c) => {
                const sp = creatureById(c.speciesId);
                if (!sp) return null;
                const stage = stageOfLevel(c.level);
                const needsHabitat = !state.habitats.includes(habitatForCategory(sp.category).id);
                const mood = moodOf(c);
                return (
                  <button
                    key={c.uid}
                    onClick={() => onSelect(c.uid)}
                    className="bg-white rounded-3xl shadow p-3 text-left active:scale-[0.98] transition"
                  >
                    <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#FFF9EC]">
                      <div
                        className={`absolute inset-0 ${motionClass(sp.category)}`}
                        style={{ animationDelay: `${(c.uid.charCodeAt(0) % 5) * 0.4}s` }}
                      >
                        <Image
                          src={creatureImageSrc(sp.id, stage)}
                          alt={sp.name}
                          fill
                          sizes="200px"
                          className={`object-cover ${stage === 2 ? "scale-[0.83]" : ""} ${needsHabitat ? "opacity-70" : ""} ${mood === "sad" ? "saturate-[.55]" : ""}`}
                        />
                      </div>
                      <span className="absolute bottom-1.5 left-1.5 bg-black/55 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                        Lv.{c.level}
                      </span>
                      <span className="absolute top-1.5 right-1.5 bg-white/90 w-8 h-8 flex items-center justify-center rounded-full shadow-sm text-base">
                        {MOOD_FACE[mood]}
                      </span>
                      <span className="absolute bottom-1.5 right-1.5 bg-orange-500/90 text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                        {stageName(sp.category, stage)}
                      </span>
                      {needsHabitat && (
                        <span className="absolute top-1.5 left-1.5 bg-sky-600 text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                          すみか まち
                        </span>
                      )}
                    </div>
                    <div className="mt-2 font-extrabold leading-tight">{c.name?.trim() || sp.name}</div>
                    {c.name?.trim() && <div className="text-[11px] text-gray-400">{sp.name}</div>}
                    <div className="mt-2 bg-[#FFF9EC] border border-orange-100 rounded-2xl px-3 py-1.5 text-[13px] font-bold text-gray-700 leading-snug">
                      💬 {lineFor(c, tick)}
                    </div>
                    <div className="mt-1.5 space-y-1">
                      <StatusBar label="おなか" emoji="🍚" value={c.hunger} color="bg-orange-400" />
                      <StatusBar label="ごきげん" emoji="💛" value={c.happy} color="bg-pink-400" />
                    </div>
                  </button>
                );
              })}
            </div>
            {state.creatures.some((c) => {
              const sp = creatureById(c.speciesId);
              return sp && !state.habitats.includes(habitatForCategory(sp.category).id);
            }) && (
              <p className="text-xs text-sky-700 bg-sky-50 border border-sky-100 rounded-2xl px-4 py-2.5 mt-3 leading-5">
                「すみか まち」の こは、すみか（すいそう・むしかご など）を おみせで かうと いっしょに くらせるよ。
              </p>
            )}
            {state.creatures.length >= state.capacity && (
              <p className="text-xs text-amber-700 bg-amber-50 border border-amber-100 rounded-2xl px-4 py-2.5 mt-3 leading-5">
                おへやが いっぱいです。おみせで「おへやを ひろげる」と、もっと なかまを むかえられるよ。
              </p>
            )}
          </>
        )}
      </div>

      <div className="bg-white rounded-3xl shadow p-4 text-center text-sm text-gray-500">
        クイズは なんかいでも できるよ。やれば やるほど わくポンが たまる！
        <br />
        （たまごは 1にち 1こまで）
      </div>
    </section>
  );
}

/* ================= クイズ ================= */

function QuizTab({
  eggAvailableToday,
  hasCreatures,
  onFinish,
  onNavigate,
  onProgressChange,
}: {
  eggAvailableToday: boolean;
  hasCreatures: boolean;
  onFinish: (correct: number) => { coinsGained: number; eggGained: boolean };
  onNavigate: (tab: Tab) => void;
  onProgressChange: (inProgress: boolean) => void;
}) {
  const [phase, setPhase] = useState<"intro" | "playing" | "result">("intro");
  const [questions, setQuestions] = useState<GameQuestion[]>([]);
  const [idx, setIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [result, setResult] = useState<{ coinsGained: number; eggGained: boolean } | null>(null);

  // クイズの途中かどうかを親（タブバーの「とちゅう」表示）に知らせる
  useEffect(() => {
    onProgressChange(phase === "playing");
  }, [phase, onProgressChange]);

  const start = () => {
    // 今日すでに出た問題は避けて生成し、出た問題を記録する（その日のかぶり防止）
    const qs = generateRound(new Set(askedKeysToday()));
    recordAskedQuestions(qs.map((q) => q.key));
    setQuestions(qs);
    setIdx(0);
    setCorrect(0);
    setPicked(null);
    setResult(null);
    setPhase("playing");
  };

  const answer = (choice: string) => {
    if (picked) return;
    const q = questions[idx];
    setPicked(choice);
    const isCorrect = choice === q.answer;
    const newCorrect = correct + (isCorrect ? 1 : 0);
    setCorrect(newCorrect);
    setTimeout(() => {
      if (idx + 1 >= questions.length) {
        const r = onFinish(newCorrect);
        setResult(r);
        setPhase("result");
      } else {
        setIdx(idx + 1);
        setPicked(null);
      }
    }, 1400);
  };

  if (phase === "intro") {
    return (
      <section className="mt-4 bg-white rounded-3xl shadow p-6 text-center">
        <div className="text-5xl mb-2">✏️</div>
        <h2 className="text-2xl font-extrabold mb-2">わくわくクイズ</h2>
        <p className="text-sm text-gray-600 leading-7">
          もんだいは 10もん。ぜんぶ おわったら、せいかいした かずに あわせて
          <br />
          わくポンが まとめて もらえるよ。ぜんぶ せいかいすると 150わくポン！
        </p>
        <p className="text-sm text-gray-600 leading-7 mt-2">
          {eggAvailableToday
            ? "10もん とくと、きょうの たまごが もらえるよ🥚"
            : "きょうの たまごは もらったよ。わくポンは なんかいでも たまるよ。"}
        </p>
        {hasCreatures && (
          <p className="text-xs text-gray-400 mt-2">がんばると なかまも すこし せいちょうするよ</p>
        )}
        <button
          onClick={start}
          className="mt-5 bg-orange-500 text-white text-xl font-extrabold px-10 py-4 rounded-3xl shadow active:scale-95 transition"
        >
          スタート！
        </button>
      </section>
    );
  }

  if (phase === "result" && result) {
    return (
      <section className="mt-4 bg-white rounded-3xl shadow p-6 text-center wt-pop-in">
        <div className="text-5xl mb-2">{correct === 10 ? "🏆" : correct >= 7 ? "🎉" : "🌱"}</div>
        <h2 className="text-2xl font-extrabold">
          {correct === 10 ? "ぜんぶ せいかい！すごい！" : `${correct}もん せいかい！`}
        </h2>
        <p className="text-gray-600 mt-2">
          🌟 <span className="font-extrabold text-amber-600 text-lg">{result.coinsGained}わくポン</span> ゲット！
        </p>
        {result.eggGained && (
          <div className="mt-3 bg-amber-50 border border-amber-200 rounded-2xl p-3 font-extrabold text-amber-700">
            🥚 きょうの たまごを もらったよ！
            <br />
            <span className="text-sm font-bold">ホームで タップして あたためよう</span>
          </div>
        )}
        <div className="mt-5 flex gap-3 justify-center">
          <button onClick={start} className="bg-orange-500 text-white font-extrabold px-6 py-3.5 rounded-2xl shadow active:scale-95 transition">
            もういちど
          </button>
          <button
            onClick={() => onNavigate("home")}
            className="bg-white text-gray-600 font-extrabold px-6 py-3.5 rounded-2xl shadow active:scale-95 transition"
          >
            🏠 ホームへ
          </button>
        </div>
      </section>
    );
  }

  const q = questions[idx];
  if (!q) return null;
  const isCorrect = picked === q.answer;

  return (
    <section className="mt-4">
      {/* 進み具合 */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-sm font-extrabold text-gray-500">
          {idx + 1} / {questions.length} もん
        </span>
        <div className="flex-1 h-3 bg-white rounded-full shadow-inner overflow-hidden">
          <div
            className="h-full bg-orange-400 rounded-full transition-all"
            style={{ width: `${((idx + (picked ? 1 : 0)) / questions.length) * 100}%` }}
          />
        </div>
        <span className="text-sm font-extrabold text-emerald-600">⭕ {correct}</span>
      </div>

      {/* 途中でもホーム・おみせへ行けるボタン（戻れば続きからできる） */}
      <div className="flex items-center gap-2 mb-3">
        <button
          onClick={() => onNavigate("home")}
          className="bg-white rounded-full shadow px-4 py-2 text-sm font-extrabold text-gray-600 active:scale-95 transition"
        >
          🏠 ホームへ
        </button>
        <button
          onClick={() => onNavigate("shop")}
          className="bg-white rounded-full shadow px-4 py-2 text-sm font-extrabold text-gray-600 active:scale-95 transition"
        >
          🛒 おみせへ
        </button>
        <span className="text-[11px] font-bold text-gray-400 leading-tight">
          とちゅうで やめても
          <br />
          もどれば つづきから できるよ
        </span>
      </div>

      <div className="bg-white rounded-3xl shadow p-5 relative overflow-hidden">
        <div className="text-xs font-bold text-gray-400 mb-1">{q.genre}</div>
        <div className="text-2xl font-extrabold leading-snug min-h-16">{q.text}</div>
        {q.visual && (
          <div className="mt-3 text-4xl leading-relaxed break-words whitespace-pre-line bg-[#FFF9EC] rounded-2xl px-4 py-3 text-center">
            {q.visual}
          </div>
        )}

        <div className="mt-5 grid gap-3">
          {q.choices.map((choice) => {
            const isAnswer = choice === q.answer;
            const isPicked = choice === picked;
            let cls = "bg-orange-50 border-orange-200 text-gray-800 active:scale-[0.98]";
            if (picked) {
              if (isAnswer) cls = "bg-emerald-100 border-emerald-400 text-emerald-800";
              else if (isPicked) cls = "bg-rose-100 border-rose-300 text-rose-700";
              else cls = "bg-gray-50 border-gray-200 text-gray-400";
            }
            return (
              <button
                key={choice}
                onClick={() => answer(choice)}
                disabled={!!picked}
                className={`border-2 rounded-3xl py-4 text-3xl font-extrabold shadow-sm transition ${cls}`}
              >
                {choice}
              </button>
            );
          })}
        </div>

        {picked && (
          <div className="absolute inset-x-0 top-24 flex justify-center pointer-events-none">
            <div className={`wt-feedback text-7xl font-black ${isCorrect ? "text-emerald-500" : "text-rose-400"}`}>
              {isCorrect ? "⭕" : "❌"}
            </div>
          </div>
        )}
        {picked && !isCorrect && (
          <p className="mt-3 text-center font-bold text-gray-500">
            こたえは「{q.answer}」だよ。つぎは がんばろう！
          </p>
        )}
        {picked && isCorrect && (
          <p className="mt-3 text-center font-bold text-emerald-600">せいかい！そのちょうし！</p>
        )}
      </div>
    </section>
  );
}

/* ================= いきもの詳細 ================= */

function CreatureModal({
  owned,
  onClose,
  items,
  habitats,
  onGoShop,
  onGoHome,
  showToast,
}: {
  owned: OwnedCreature;
  onClose: () => void;
  items: Record<string, number>;
  habitats: string[];
  onGoShop: () => void;
  onGoHome: () => void;
  showToast: (msg: string) => void;
}) {
  const [showFood, setShowFood] = useState(false);
  const [jumping, setJumping] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState("");
  // セリフを定期的に切り替える
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 9000);
    return () => clearInterval(id);
  }, []);
  const mood = moodOf(owned);
  const sp = creatureById(owned.speciesId);
  const levelBefore = useRef(owned.level);
  const displayName = owned.name?.trim() || sp?.name || "";
  const stage = stageOfLevel(owned.level);
  const stageBefore = useRef(stage);

  useEffect(() => {
    if (!sp) return;
    if (stage > stageBefore.current) {
      showToast(`✨ しんかした！ ${displayName}は「${stageName(sp.category, stage)}」に なったよ！`);
      stageBefore.current = stage;
      levelBefore.current = owned.level;
    } else if (owned.level > levelBefore.current) {
      showToast(`🎉 ${displayName}が レベル${owned.level}に あがった！`);
      levelBefore.current = owned.level;
    }
  }, [owned.level, stage, sp, displayName, showToast]);

  if (!sp) return null;
  const isPlant = sp.category === "しょくぶつ";
  const nextExp = expForNextLevel(owned.level);
  const foodStock = SHOP_ITEMS.filter((i) => (items[i.id] ?? 0) > 0);
  const habitat = habitatForCategory(sp.category);
  const needsHabitat = !habitats.includes(habitat.id);
  const nextStageLevel = stage < 5 ? STAGE_LEVELS[stage] : null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-3xl max-w-sm w-full p-5 wt-pop-in max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#FFF9EC] mb-3">
          <div className="absolute inset-0 cursor-pointer" onClick={() => setJumping(true)}>
            <div
              className={`absolute inset-0 ${jumping ? "wt-jump" : motionClass(sp.category)}`}
              onAnimationEnd={() => jumping && setJumping(false)}
            >
              <Image
                src={creatureImageSrc(sp.id, stage)}
                alt={sp.name}
                fill
                sizes="400px"
                className={`object-cover ${stage === 2 ? "scale-[0.83]" : ""} ${mood === "sad" ? "saturate-[.55]" : ""}`}
              />
            </div>
          </div>
          <span className="absolute top-2 left-2 bg-white/90 w-10 h-10 flex items-center justify-center rounded-full shadow text-xl">
            {MOOD_FACE[mood]}
          </span>
          <span className="absolute bottom-2 left-2 bg-black/55 text-white text-sm font-bold px-2.5 py-1 rounded-full">
            Lv.{owned.level}
          </span>
          <span className="absolute bottom-2 right-2 bg-orange-500/90 text-white text-sm font-bold px-2.5 py-1 rounded-full">
            {stageName(sp.category, stage)}
          </span>
          {stage >= 5 && <span className="absolute top-2 right-2 text-2xl">👑</span>}
        </div>
        <p className="text-center text-[11px] font-bold text-gray-400 -mt-1.5 mb-2">タップすると ぴょん！と はねるよ</p>

        <div className="bg-[#FFF9EC] border border-orange-100 rounded-2xl px-4 py-2.5 text-sm font-bold text-gray-700 leading-snug mb-3">
          💬 {lineFor(owned, tick)}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-2xl font-extrabold">{displayName}</span>
          <RarityBadge rarity={sp.rarity} />
          {!editingName && (
            <button
              onClick={() => {
                setNameInput(owned.name ?? "");
                setEditingName(true);
              }}
              className="text-xs font-extrabold bg-orange-100 text-orange-700 px-2.5 py-1.5 rounded-full active:scale-95 transition"
            >
              ✏️ なまえを かえる
            </button>
          )}
        </div>
        {editingName && (
          <div className="mt-2 flex gap-2">
            <input
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={sp.name}
              maxLength={12}
              autoFocus
              className="flex-1 border-2 border-orange-200 rounded-2xl px-3 py-2 font-bold focus:outline-none focus:border-orange-400"
            />
            <button
              onClick={() => {
                renameCreature(owned.uid, nameInput);
                setEditingName(false);
                showToast("なまえを かえたよ！");
              }}
              className="bg-orange-500 text-white font-extrabold px-4 rounded-2xl active:scale-95 transition"
            >
              けってい
            </button>
            <button onClick={() => setEditingName(false)} className="bg-gray-100 font-extrabold px-3 rounded-2xl">
              やめる
            </button>
          </div>
        )}
        {owned.name?.trim() && <div className="text-xs text-gray-400 mt-0.5">しゅるい: {sp.name}</div>}
        <p className="text-sm text-gray-600 mt-1.5 leading-6">{sp.description}</p>

        {needsHabitat && (
          <div className="mt-3 bg-sky-50 border border-sky-200 rounded-2xl p-3.5">
            <div className="font-extrabold text-sky-800 text-sm">
              {habitat.emoji} この こには「{habitat.name}」が ひつようだよ
            </div>
            <p className="text-xs text-sky-700 mt-1 leading-5">
              {sp.category}の いきものは、すみかが ないと いっしょに くらせないんだ。おみせで かってあげよう。
            </p>
            <button
              onClick={onGoShop}
              className="mt-2.5 w-full bg-sky-500 text-white font-extrabold py-3 rounded-2xl shadow active:scale-95 transition"
            >
              おみせで {habitat.name}を さがす
            </button>
          </div>
        )}

        {/* ステータス */}
        <div className="mt-4 space-y-2.5 bg-[#FFF9EC] rounded-2xl p-4">
          <div className="flex items-center gap-2">
            <span className="text-sm w-20 shrink-0">⭐ レベル</span>
            <div className="flex-1 h-3.5 bg-white rounded-full overflow-hidden">
              <div className="h-full bg-amber-400 rounded-full" style={{ width: `${(owned.exp / nextExp) * 100}%` }} />
            </div>
            <span className="text-xs text-gray-500 w-14 text-right">
              {owned.exp}/{nextExp}
            </span>
          </div>
          <StatusBar label="おなか" emoji="🍚" value={owned.hunger} color="bg-orange-400" />
          <StatusBar label="ごきげん" emoji="💛" value={owned.happy} color="bg-pink-400" />
          {/* しんかの段階 */}
          <div className="pt-1.5">
            <div className="text-xs font-extrabold text-gray-500 mb-1.5">🌱 しんか（5だんかい）</div>
            <div className="flex items-center gap-1">
              {STAGE_LEVELS.map((lv, i) => {
                const s = i + 1;
                const reached = stage >= s;
                const current = stage === s;
                return (
                  <div key={s} className="flex-1 text-center">
                    <div
                      className={`h-2.5 rounded-full ${reached ? "bg-emerald-400" : "bg-gray-200"} ${
                        current ? "ring-2 ring-emerald-300" : ""
                      }`}
                    />
                    <div className={`text-[10px] mt-1 font-bold ${current ? "text-emerald-600" : "text-gray-400"}`}>
                      {stageName(sp.category, s)}
                    </div>
                    <div className="text-[9px] text-gray-400">Lv{lv}</div>
                  </div>
                );
              })}
            </div>
            <div className="text-[11px] text-gray-400 mt-1">
              {nextStageLevel
                ? `つぎの しんかは Lv${nextStageLevel}（${stageName(sp.category, stage + 1)}）`
                : "かんぜんたいに なったよ！すごい！"}
            </div>
          </div>
          <div className="text-xs text-gray-500 pt-1">
            なかよし度: おせわ {owned.careCount}かい ／ うまれた日: {owned.bornAt.slice(0, 10)} ／ ねだん: 🌟{sp.price}
          </div>
          <div className="text-xs text-gray-500">
            すきな ごはん: {itemById(sp.favoriteFood)?.emoji} {itemById(sp.favoriteFood)?.name}
            （あげると とくに よろこぶよ）
          </div>
        </div>

        {/* お世話ボタン（すみかがない場合は出さない） */}
        {needsHabitat ? null : !showFood ? (
          <div className="mt-4 grid grid-cols-2 gap-3">
            {isPlant ? (
              <button
                onClick={() => {
                  waterCreature(owned.uid);
                  showToast("おみずを あげたよ💧");
                }}
                className="bg-sky-500 text-white font-extrabold py-3.5 rounded-2xl shadow active:scale-95 transition"
              >
                💧 おみずを あげる
              </button>
            ) : (
              <button
                onClick={() => setShowFood(true)}
                className="bg-orange-500 text-white font-extrabold py-3.5 rounded-2xl shadow active:scale-95 transition"
              >
                🍚 ごはんを あげる
              </button>
            )}
            <button
              onClick={() => {
                playWithCreature(owned.uid);
                showToast(isPlant ? "やさしく なでたよ🌿" : "いっしょに あそんだよ！");
              }}
              className="bg-pink-500 text-white font-extrabold py-3.5 rounded-2xl shadow active:scale-95 transition"
            >
              {isPlant ? "🌿 なでる" : "🎾 あそぶ"}
            </button>
          </div>
        ) : (
          <div className="mt-4">
            <div className="font-extrabold mb-2">どの ごはんを あげる？</div>
            {foodStock.length === 0 ? (
              <p className="text-sm text-gray-500 leading-6">
                ごはんが ないみたい。「おみせ」で かってきてね。
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {foodStock.map((item) => {
                  const fav = item.id === sp.favoriteFood;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        feedCreature(owned.uid, item.id, item.hungerGain, item.happyGain, fav);
                        setShowFood(false);
                        showToast(fav ? `だいすきな ${item.name}！ とっても よろこんだよ` : `${item.name}を たべたよ`);
                      }}
                      className={`border-2 rounded-2xl p-3 text-left active:scale-[0.98] transition ${
                        fav ? "border-amber-400 bg-amber-50" : "border-gray-200 bg-white"
                      }`}
                    >
                      <span className="text-2xl">{item.emoji}</span>
                      <div className="font-extrabold text-sm">
                        {item.name} <span className="text-gray-400 font-bold">×{items[item.id]}</span>
                      </div>
                      {fav && <div className="text-[11px] font-bold text-amber-600">⭐ だいすき！</div>}
                    </button>
                  );
                })}
              </div>
            )}
            <button onClick={() => setShowFood(false)} className="mt-3 w-full bg-gray-100 font-extrabold py-2.5 rounded-2xl">
              もどる
            </button>
          </div>
        )}

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            onClick={onGoHome}
            className="bg-orange-500 text-white font-extrabold py-3 rounded-2xl shadow active:scale-95 transition"
          >
            🏠 ホームへ
          </button>
          <button
            onClick={onGoShop}
            className="bg-white border-2 border-orange-200 text-orange-700 font-extrabold py-3 rounded-2xl active:scale-95 transition"
          >
            🛒 おみせへ
          </button>
        </div>
        <button onClick={onClose} className="mt-2 w-full bg-gray-100 font-extrabold py-3 rounded-2xl">
          とじる
        </button>
      </div>
    </div>
  );
}
