"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    a8adscript?: (target: string) => { showAd: (params: unknown) => void };
  }
}

/**
 * A8.net 商品リンク（Berpy「かみかみウサ」専用）。「広告」表記つき。
 * 発行コードの span プレースホルダ + ad.js + a8adscript('body').showAd(...) を
 * App Router で動作するよう useEffect で再現している。
 */
export default function BerpyProductLink() {
  useEffect(() => {
    const show = () => {
      try {
        window.a8adscript?.("body").showAd({
          req: {
            mat: "4BIH37+7IAXA2+5TGA+BWGDT",
            alt: "商品リンク",
            id: "4B74NBk-g7-vCZkPyW",
          },
          goods: {
            ejp: "https://berpystore.com/products/bp-hgtmu",
            imu: "https://cdn.shopify.com/s/files/1/0520/4259/6520/files/2_f9c5368f-270f-4886-91b6-855bc5ebabd2.png?v=1776389703",
          },
        });
      } catch {
        // 広告スクリプトの読み込み失敗は致命的ではないので握りつぶす
      }
    };

    if (window.a8adscript) {
      show();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://statics.a8.net/ad/ad.js";
    script.async = true;
    script.onload = show;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="mx-auto max-w-md text-center px-4 py-6">
      <p className="text-xs text-gray-400 mb-2">広告</p>
      <span className="a8ad 4B74NBk-g7-vCZkPyW"></span>
    </div>
  );
}
