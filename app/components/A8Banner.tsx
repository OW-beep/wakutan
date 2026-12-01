/**
 * A8.net バナー（300×250）。「広告」表記つき。
 * ブログ記事の下部などに共通で配置する。
 */
export default function A8Banner() {
  return (
    <div className="mx-auto max-w-md text-center px-4 py-8">
      <p className="text-xs text-gray-400 mb-2">広告</p>
      <a
        href="https://px.a8.net/svt/ejp?a8mat=4BGWQB+FUYTRU+2P76+6WUC1"
        rel="nofollow sponsored"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          width={300}
          height={250}
          alt=""
          src="https://www20.a8.net/svt/bgt?aid=261129395959&wid=006&eno=01&mid=s00000012597001161000&mc=1"
          className="mx-auto"
        />
      </a>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        width={1}
        height={1}
        src="https://www17.a8.net/0.gif?a8mat=4BGWQB+FUYTRU+2P76+6WUC1"
        alt=""
      />
    </div>
  );
}
