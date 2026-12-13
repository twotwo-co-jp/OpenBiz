import { describe, expect, it } from "vitest";
import { applyOrder, moveTo, reslot } from "./reorder";

const items = ["a", "b", "c", "d"].map((id) => ({ id }));
const ids = (xs: { id: string }[]) => xs.map((x) => x.id);

describe("applyOrder", () => {
  it("order が空なら元のまま", () => expect(ids(applyOrder(items, []))).toEqual(["a", "b", "c", "d"]));
  it("order の順に並べ、載っていないものは元の順で末尾へ", () => expect(ids(applyOrder(items, ["c", "a"]))).toEqual(["c", "a", "b", "d"]));
  it("存在しない ID は無視する", () => expect(ids(applyOrder(items, ["x", "d"]))).toEqual(["d", "a", "b", "c"]));
});

describe("moveTo", () => {
  it("下へ動かすと、相手のあった位置に入る", () => expect(moveTo(["a", "b", "c", "d"], "a", "c")).toEqual(["b", "c", "a", "d"]));
  it("上へ動かすと、相手の前に入る", () => expect(moveTo(["a", "b", "c", "d"], "d", "b")).toEqual(["a", "d", "b", "c"]));
  it("同じ項目や存在しない相手なら変えない", () => {
    expect(moveTo(["a", "b"], "a", "a")).toEqual(["a", "b"]);
    expect(moveTo(["a", "b"], "a", "z")).toEqual(["a", "b"]);
  });
});

describe("reslot", () => {
  it("隠れている項目の位置は動かさず、見えている項目だけ入れ替える", () => {
    // 全体 a b c d のうち b が隠れていて、見えているのは a c d。c を先頭に動かした → c a d
    expect(reslot(["a", "b", "c", "d"], ["c", "a", "d"])).toEqual(["c", "b", "a", "d"]);
  });
});
