import type { Metadata } from "next";
import GameClient from "./GameClient";

export const metadata: Metadata = {
  title: "いきものゲーム｜クイズでわくポンをあつめて、いきものを育てよう",
  description:
    "わくたんのゲームモード。10問クイズに答えるとサイト内通貨「わくポン」がたまり、1日1個もらえる卵を孵化させて、いろいろな生き物を育てられます。動物・魚・虫・植物・空想の生き物、全16種類の図鑑つき。",
  alternates: {
    canonical: "/game",
  },
};

export default function GamePage() {
  return (
    <main className="min-h-screen bg-yellow-50">
      <div className="max-w-md mx-auto px-4 pt-5">
        <h1 className="text-3xl font-extrabold text-orange-700 leading-tight">
          🐣 いきものといっしょ
        </h1>
        <p className="text-sm text-gray-600 leading-6 mt-1">
          クイズに こたえて「わくポン」を あつめよう。10もん とくと 1にち 1こ、たまごが もらえるよ。
          たまごから うまれた いきものを、ごはんを あげて おおきく そだてよう！
        </p>
        <details className="mt-3 bg-white rounded-2xl shadow p-4 text-sm text-gray-600 leading-6">
          <summary className="font-bold text-gray-700 cursor-pointer">保護者の方へ（あそびかた）</summary>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>クイズは1回10問、10問の結果に応じてまとめてサイト内通貨「わくポン」がもらえます（全問正解で150わくポン）。1問ごとの付与はありません。回数の上限はありません。</li>
            <li>10問解くと、その日1回だけ「卵」がもらえ、タップで孵化します。出てくる生き物はレア度で確率が変わります。</li>
            <li>生き物には名前をつけられます（孵化時と、生き物のページから変更可能）。</li>
            <li>生き物はレベルに応じて5段階に進化します（Lv1/3/5/8/12）。第1段階と第5段階は専用の姿の画像になります。</li>
            <li>実生活と同じように、生き物には「すみか」が必要です（魚には水槽セット、虫には虫かご、植物には植木鉢など）。すみかはショップでわくポンで購入でき、ない間は一緒には暮らせません。</li>
            <li>一緒に暮らせる生き物は最初3匹まで。ショップの「おへやをひろげる」で上限を増やせます。</li>
            <li>育成に必要なごはんなどのアイテムも、貯めたわくポンでサイト内ショップで購入できます（実課金はありません）。</li>
            <li>生き物のステータス（おなか・ごきげん・レベル）は時間でゆるやかに変化しますが、病気になったり消えたりするペナルティはありません。</li>
            <li>データはこの端末の中だけに保存されます（ログイン不要）。</li>
          </ul>
        </details>
      </div>
      <GameClient />
    </main>
  );
}
