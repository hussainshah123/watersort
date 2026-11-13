import { canPour, isSolved, pour, solve, topInfo } from '../src/game/logic';
import { generateLevel, starsFor } from '../src/game/levels';

test('topInfo returns the top contiguous run', () => {
  expect(topInfo([0, 1, 1, 1])).toEqual({ color: 1, count: 3 });
  expect(topInfo([])).toEqual({ color: null, count: 0 });
});

test('canPour respects colour match and capacity', () => {
  const s = [[0, 0], [0], [], [1, 1, 1, 1]];
  expect(canPour(s, 0, 1)).toBe(true); // 0 onto 0
  expect(canPour(s, 0, 2)).toBe(true); // onto empty
  expect(canPour(s, 0, 3)).toBe(false); // full + colour mismatch
  expect(canPour(s, 2, 0)).toBe(false); // empty source
});

test('pour moves the whole top run when there is room', () => {
  const s = [[1, 0, 0], [0]];
  const ns = pour(s, 0, 1);
  expect(ns[0]).toEqual([1]);
  expect(ns[1]).toEqual([0, 0, 0]);
});

test('isSolved only when every tube is empty or a full single colour', () => {
  expect(isSolved([[0, 0, 0, 0], []])).toBe(true);
  expect(isSolved([[0, 0, 0], []])).toBe(false);
});

test('solver solves a simple scramble', () => {
  const s = [[0, 1, 0, 1], [1, 0, 1, 0], [], []];
  const sol = solve(s);
  expect(Array.isArray(sol)).toBe(true);
  let cur = s;
  sol.forEach(([f, t]) => {
    cur = pour(cur, f, t);
    expect(cur).not.toBeNull();
  });
  expect(isSolved(cur)).toBe(true);
});

test('generated levels are always solvable', () => {
  for (const level of [1, 3, 6, 10, 15]) {
    const { bottles, par } = generateLevel(level);
    expect(isSolved(bottles)).toBe(false);
    expect(solve(bottles)).not.toBeNull();
    expect(par).toBeGreaterThan(0);
  }
});

test('level generation is deterministic', () => {
  for (const level of [1, 4, 9]) {
    expect(generateLevel(level).bottles).toEqual(generateLevel(level).bottles);
  }
});

test('stars drop as the player drifts from par', () => {
  expect(starsFor(10, 10)).toBe(3);
  expect(starsFor(12, 10)).toBe(3);
  expect(starsFor(13, 10)).toBe(2);
  expect(starsFor(16, 10)).toBe(2);
  expect(starsFor(17, 10)).toBe(1);
});

describe('board layout', () => {
  const { CELL_H, CELL_W, boardRows, layoutBoard } = require('../src/game/layout');

  test('every bottle fits the available area at every level size', () => {
    // Small phone board area up to a tablet-ish one.
    for (const [w, h] of [[296, 330], [336, 480], [388, 620], [700, 800]]) {
      for (let count = 2; count <= 15; count++) {
        const g = layoutBoard(count, w, h);
        expect(g.scale).toBeGreaterThan(0);
        expect(g.scale).toBeLessThanOrEqual(1);
        expect(g.cols * g.rows).toBeGreaterThanOrEqual(count);
        expect(g.cols * CELL_W * g.scale).toBeLessThanOrEqual(w + 0.01);
        expect(g.rows * CELL_H * g.scale).toBeLessThanOrEqual(h + 0.01);
      }
    }
  });

  test('rows cover each bottle index exactly once', () => {
    expect(boardRows(9, 5)).toEqual([[0, 1, 2, 3, 4], [5, 6, 7, 8]]);
    const g = layoutBoard(14, 336, 480);
    expect(boardRows(14, g.cols).flat()).toEqual([...Array(14).keys()]);
    expect(boardRows(14, g.cols)).toHaveLength(g.rows);
  });
});
