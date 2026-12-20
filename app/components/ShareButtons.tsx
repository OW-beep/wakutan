"use client";

import { useState } from "react";

/**
 * 記事ページ共通の共有導線。
 * X（旧Twitter）への投稿とリンクコピーを提供する。
 * タイトルとURLは表示中のページから取得するため、どの記事でもそのまま使える。
 */
export default function ShareButtons() {
  const [copied, setCopied] = useState(false);

  const shareOnX = () => {
    const url = window.location.href;
    const text = document.title;
    const intent = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      text
    )}&url=${encodeURIComponent(url)}`;
    window.open(intent, "_blank", "noopener,noreferrer");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 pb-4">
      <div className="flex flex-wrap items-center gap-3 bg-white border border-orange-100 rounded-2xl p-4 shadow-sm">
        <span className="font-bold text-gray-700">この記事を共有する</span>
        <button
          type="button"
          onClick={shareOnX}
          className="bg-black text-white font-bold px-4 py-2 rounded-full hover:opacity-80 transition"
        >
          𝕏 で共有
        </button>
        <button
          type="button"
          onClick={copyLink}
          className="bg-orange-100 text-orange-800 font-bold px-4 py-2 rounded-full hover:bg-orange-200 transition"
        >
          {copied ? "コピーしました" : "リンクをコピー"}
        </button>
      </div>
    </div>
  );
}
