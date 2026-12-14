/**
 * 「つみき」問題（立方体を組み合わせて数を数える、空間認知の問題）用のデータ型とヘルパー。
 *
 * CubeShape は「上から見た れつ×ぎょう」ごとの高さ（つみあげた 立方体の数）を表す。
 * 例: [[2,3]] は横に2れつ並んでいて、高さがそれぞれ2こ・3このタワー。
 *     [[1,2],[2,1]] は2ぎょう×2れつで、それぞれの高さが 1,2 / 2,1 のかたまり。
 *
 * 高さ0のマスは「そこにはつみきが無い」ことを表す（かけた形も作れる）。
 */
export type CubeShape = number[][];

export function totalCubes(shape: CubeShape): number {
  return shape.reduce((sum, row) => sum + row.reduce((a, b) => a + b, 0), 0);
}

/**
 * 2れつ・3れつ（おく行きのある形）のつみき問題の形を列挙する。
 *
 * 空間把握の練習として、手前のタワーにかくれて見えないつみきも数える問題にする。
 * ただし、どのマスも「つみきがあるかないか」が見た目で判断できる形だけにする。
 * 等角投影（CubeStack）では、てっぺんの面の見え方は手前のタワーとの高さの差で決まる。
 *  - ななめ手前のタワーが自分より高いと、てっぺんは完全にかくれて見えない
 *  - 手前左と右どなりの両方が自分より高いと、てっぺんは完全にかくれて見えない
 *  - どちらか片方だけが高い場合は、てっぺんの半分ほどが見える（あると判断できる）
 * そのため、次の条件を付けている。
 *  - ななめ手前のタワーは、自分より高くしない
 *  - 手前左と右どなりの両方を、自分より高くしない
 *  - 手前左のタワーは、自分より1こ高いまで（従来条件）
 * この条件で、どのマスもてっぺんの半分ほど以上が見えることが保証される
 * （2つ先のタワーは、間のタワーへの条件の連鎖で、てっぺんを新たにかくせない）。
 *
 * 列挙した中から決定的にシャッフルして、target 件ほどに絞って返す。
 */
export function multiRowCubeShapes(
  rows: number,
  cols: number,
  maxHeight: number,
  maxTotal: number,
  target: number
): CubeShape[] {
  const cells = rows * cols;
  const all: CubeShape[] = [];
  const combos = Math.pow(maxHeight, cells);

  for (let n = 0; n < combos; n++) {
    const flat: number[] = [];
    let rest = n;
    for (let i = 0; i < cells; i++) {
      flat.push((rest % maxHeight) + 1);
      rest = Math.floor(rest / maxHeight);
    }
    const shape: CubeShape = [];
    for (let r = 0; r < rows; r++) shape.push(flat.slice(r * cols, (r + 1) * cols));

    // 高さが全部同じ形は除く（列ごとに高さが変わる形だけにする）
    if (new Set(flat).size < 2) continue;
    // れつ同士がまったく同じ形も除く
    const rowKeys = shape.map(row => row.join(","));
    if (new Set(rowKeys).size < rows) continue;
    // 合計の上限と、平らすぎる形（ほとんど高さ1）の除外
    const total = totalCubes(shape);
    if (total > maxTotal) continue;
    if (total < Math.ceil(cells * 1.4)) continue;
    // どのマスも「あるかないか」判断できる条件（てっぺんの半分ほど以上が見える）
    let ok = true;
    for (let r = 0; r < rows && ok; r++) {
      for (let c = 0; c < cols && ok; c++) {
        const h = shape[r][c];
        const frontLeft = r + 1 < rows ? shape[r + 1][c] : null;
        const right = c + 1 < cols ? shape[r][c + 1] : null;
        const frontCenter =
          r + 1 < rows && c + 1 < cols ? shape[r + 1][c + 1] : null;
        // 手前左は自分より1こ高いまで
        if (frontLeft !== null && frontLeft > h + 1) ok = false;
        // ななめ手前が自分より高いと、てっぺんが完全にかくれる
        if (frontCenter !== null && frontCenter > h) ok = false;
        // 手前左と右どなりの両方が自分より高いと、てっぺんが完全にかくれる
        if (
          frontLeft !== null &&
          right !== null &&
          frontLeft > h &&
          right > h
        )
          ok = false;
      }
    }
    if (ok) all.push(shape);
  }

  if (all.length <= target) return all;
  // 列挙順の偏りを避けるため、決定的な乱数でシャッフルしてから拾う
  let state = rows * 1000 + cols * 100 + maxHeight * 10 + maxTotal;
  const nextRandom = () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
  const shuffled = [...all];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(nextRandom() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, target);
}

/**
 * 高さの内訳を、子どもにも分かる短い日本語で説明する文章を作る。
 * 例: "つみきは 2こ・3こ・1こ・2こで、あわせて 8こだよ。"
 * 2れつ以上は、れつごとに分けて説明する。
 * 例: "おくの れつは 3こ・4こ、てまえの れつは 2こ・3こで、あわせて 12こだよ。
 *      かくれている つみきも かぞえているよ。"
 */
export function describeCubes(shape: CubeShape): string {
  const total = totalCubes(shape);
  if (shape.length === 1) {
    const cols = shape.flat().filter(h => h > 0);
    const parts = cols.map(h => `${h}こ`).join("・");
    return `つみきは ${parts}で、あわせて ${total}こだよ。`;
  }
  const labels =
    shape.length === 2
      ? ["おくの れつ", "てまえの れつ"]
      : ["おくの れつ", "まんなかの れつ", "てまえの れつ"];
  const rowParts = shape
    .map((row, i) => `${labels[i]}は ${row.map(h => `${h}こ`).join("・")}`)
    .join("、");
  return `${rowParts}で、あわせて ${total}こだよ。かくれている つみきも かぞえているよ。`;
}
