"use client";

import { useEffect, useRef, useState } from "react";
import { OHANASHI_STORIES, type OhanashiStory } from "@/lib/ohanashi";

type Phase = "listen" | "quiz" | "done";

export default function OhanashiPlayer() {
  const [story, setStory] = useState<OhanashiStory | null>(null);
  const [phase, setPhase] = useState<Phase>("listen");
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showText, setShowText] = useState(false);
  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // お話を切り替えたら、再生状態と問題をリセットする
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setPlaying(false);
    setProgress(0);
    setPhase("listen");
    setShowText(false);
    setQIndex(0);
    setPicked(null);
    setCorrectCount(0);
  }, [story]);

  // アンマウント時に音声を止める
  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      void audio.play();
      setPlaying(true);
    }
  };

  const restart = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    void audio.play();
    setPlaying(true);
  };

  const listenAgain = () => {
    setPhase("listen");
    restart();
  };

  const startQuiz = () => {
    audioRef.current?.pause();
    setPlaying(false);
    setQIndex(0);
    setPicked(null);
    setCorrectCount(0);
    setPhase("quiz");
  };

  const pick = (i: number) => {
    if (picked !== null || !story) return;
    setPicked(i);
    if (i === story.questions[qIndex].answer) {
      setCorrectCount((c) => c + 1);
    }
  };

  const nextQuestion = () => {
    if (!story) return;
    if (qIndex + 1 >= story.questions.length) {
      setPhase("done");
    } else {
      setQIndex(qIndex + 1);
      setPicked(null);
    }
  };

  /* ---------- お話の選択 ---------- */
  if (!story) {
    return (
      <div className="space-y-4">
        <p className="text-center font-bold text-lg text-gray-700">
          どの おはなしを きく？
        </p>
        {OHANASHI_STORIES.map((s) => (
          <button
            key={s.id}
            onClick={() => setStory(s)}
            className={`w-full text-left rounded-3xl border-4 ${s.theme.card} p-5 shadow hover:shadow-lg transition`}
          >
            <div className="flex items-center gap-4">
              <div className="text-6xl shrink-0">{s.emoji}</div>
              <div>
                <p className={`text-2xl font-extrabold ${s.theme.heading}`}>{s.title}</p>
                <p className="text-sm text-gray-600 mt-1">
                  🔊 おはなし {s.durationLabel}／もんだい {s.questions.length}もん
                </p>
              </div>
              <div className="ml-auto text-3xl shrink-0">▶</div>
            </div>
          </button>
        ))}
        <p className="text-sm text-gray-500 text-center">
          おはなしを さいごまで きいてから、もんだいに こたえてね。
        </p>
      </div>
    );
  }

  const question = story.questions[qIndex];

  return (
    <div>
      {/* 音声プレイヤー（お話が選ばれている間は常に表示） */}
      <div className={`rounded-3xl border-4 ${story.theme.card} p-5 mb-6`}>
        <div className="flex items-center gap-3 mb-3">
          <div className="text-5xl">{story.emoji}</div>
          <div>
            <p className={`text-2xl font-extrabold ${story.theme.heading}`}>{story.title}</p>
            <p className="text-sm text-gray-600">おはなし {story.durationLabel}</p>
          </div>
        </div>

        <audio
          ref={audioRef}
          src={story.audioSrc}
          preload="metadata"
          onEnded={() => setPlaying(false)}
          onTimeUpdate={(e) => {
            const a = e.currentTarget;
            if (a.duration > 0) setProgress(a.currentTime / a.duration);
          }}
        />

        <div className="h-3 bg-white rounded-full overflow-hidden border border-gray-200 mb-4">
          <div
            className={`h-full ${story.theme.button} transition-all`}
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={togglePlay}
            className={`flex-1 min-w-[180px] ${story.theme.button} text-white text-2xl font-extrabold rounded-2xl py-4 px-6 shadow hover:opacity-90 transition`}
          >
            {playing ? "⏸ とめる" : "▶ おはなしを きく"}
          </button>
          <button
            onClick={restart}
            className="bg-white text-gray-700 text-lg font-bold rounded-2xl py-4 px-5 border-2 border-gray-300 hover:bg-gray-50 transition"
          >
            🔁 はじめから きく
          </button>
        </div>

        <div className="flex flex-wrap gap-3 mt-3">
          <button
            onClick={() => setShowText((v) => !v)}
            className="text-base font-bold text-gray-600 underline underline-offset-4"
          >
            {showText ? "📖 もじを とじる" : "📖 もじで よむ（保護者の方と）"}
          </button>
          {phase === "listen" && (
            <button
              onClick={startQuiz}
              className="ml-auto bg-orange-500 text-white text-lg font-extrabold rounded-2xl py-2 px-5 shadow hover:opacity-90 transition"
            >
              ✏️ もんだいに すすむ
            </button>
          )}
        </div>

        {showText && (
          <div className="bg-white rounded-2xl p-5 mt-4 leading-8 text-gray-800">
            {story.text.map((line, i) => (
              <p key={i} className="mb-2">
                {line}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* ---------- 聞くフェーズの案内 ---------- */}
      {phase === "listen" && (
        <div className="bg-white rounded-3xl shadow p-6 text-center">
          <p className="text-xl font-bold leading-9">
            おはなしを よく きいて、
            <br />
            おぼえて いてね 🎧
          </p>
          <p className="text-gray-600 mt-2">
            ききおわったら、「もんだいに すすむ」を おしてね。
            <br />
            わからなくなったら、もういちど きいても いいよ。
          </p>
        </div>
      )}

      {/* ---------- 問題フェーズ ---------- */}
      {phase === "quiz" && (
        <div className="bg-white rounded-3xl shadow p-6">
          <p className="text-sm font-bold text-gray-500 mb-2">
            もんだい {qIndex + 1}／{story.questions.length}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug mb-5">
            {question.question}
          </h2>

          <div className="space-y-3">
            {question.choices.map((c, i) => {
              const isAnswer = i === question.answer;
              const isPicked = picked === i;
              let cls = "border-gray-300 bg-white hover:bg-orange-50";
              if (picked !== null) {
                if (isAnswer) cls = "border-green-500 bg-green-50";
                else if (isPicked) cls = "border-rose-400 bg-rose-50";
                else cls = "border-gray-200 bg-gray-50 opacity-60";
              }
              return (
                <button
                  key={i}
                  onClick={() => pick(i)}
                  disabled={picked !== null}
                  className={`w-full flex items-center gap-4 rounded-2xl border-4 ${cls} p-4 text-left transition`}
                >
                  <span className="text-4xl shrink-0">{c.emoji}</span>
                  <span className="text-2xl font-extrabold">{c.label}</span>
                  {picked !== null && isAnswer && <span className="ml-auto text-3xl">⭕</span>}
                  {picked !== null && isPicked && !isAnswer && (
                    <span className="ml-auto text-3xl">💭</span>
                  )}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div
              className={`mt-5 rounded-2xl p-5 leading-8 ${
                picked === question.answer ? "bg-green-50" : "bg-amber-50"
              }`}
            >
              <p className="text-xl font-extrabold mb-1">
                {picked === question.answer
                  ? "🎉 せいかい！"
                  : "おしい！だいじょうぶ、つぎは できるよ。"}
              </p>
              <p>{question.explanation}</p>
              <button
                onClick={nextQuestion}
                className="mt-4 bg-orange-500 text-white text-xl font-extrabold rounded-2xl py-3 px-6 shadow hover:opacity-90 transition"
              >
                {qIndex + 1 >= story.questions.length ? "けっかを みる ▶" : "つぎの もんだい ▶"}
              </button>
            </div>
          )}
        </div>
      )}

      {/* ---------- 結果フェーズ ---------- */}
      {phase === "done" && (
        <div className="bg-white rounded-3xl shadow p-6 text-center">
          <div className="text-6xl mb-3">🏅</div>
          <p className="text-2xl font-extrabold leading-9">
            よく きけたね！
            <br />
            {story.questions.length}もん中 {correctCount}もん せいかい
          </p>
          <p className="text-gray-600 mt-3 leading-7">
            おはなしを おぼえて こたえるのは、
            <br />
            耳と 頭の いい れんしゅうに なります。
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <button
              onClick={startQuiz}
              className="bg-orange-500 text-white text-lg font-extrabold rounded-2xl py-3 px-6 shadow hover:opacity-90 transition"
            >
              ✏️ もんだいを もういちど
            </button>
            <button
              onClick={listenAgain}
              className="bg-white text-gray-700 text-lg font-bold rounded-2xl py-3 px-6 border-2 border-gray-300 hover:bg-gray-50 transition"
            >
              🔁 おはなしを もういちど きく
            </button>
            <button
              onClick={() => setStory(null)}
              className="bg-white text-gray-700 text-lg font-bold rounded-2xl py-3 px-6 border-2 border-gray-300 hover:bg-gray-50 transition"
            >
              📚 ほかの おはなしを えらぶ
            </button>
          </div>
        </div>
      )}

      {phase !== "listen" && (
        <p className="text-center text-sm text-gray-500 mt-4">
          わからなくなったら、上の「はじめから きく」で おはなしを ききなおせるよ。
        </p>
      )}
    </div>
  );
}
