/**
 * A8.net キャンペーンバナー（300×250）。「広告」表記つき。
 * 案件ごとにリンク・画像・計測ピクセルを props で渡して使う。
 * （従来の A8Banner はスマイルゼミ専用のため、他案件ではこちらを使う）
 */
type Props = {
  href: string;
  imgSrc: string;
  pixelSrc: string;
  alt?: string;
};

export default function A8CampaignBanner({
  href,
  imgSrc,
  pixelSrc,
  alt = "",
}: Props) {
  return (
    <div className="mx-auto max-w-md text-center px-4 py-8">
      <p className="text-xs text-gray-400 mb-2">広告</p>
      <a href={href} rel="nofollow sponsored">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          width={300}
          height={250}
          alt={alt}
          src={imgSrc}
          className="mx-auto"
        />
      </a>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img width={1} height={1} src={pixelSrc} alt="" />
    </div>
  );
}
