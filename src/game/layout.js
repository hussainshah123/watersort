// Board layout. The number of bottles grows with the level (up to 15 with the
// extra bottle), so the grid can't be a fixed size: we pick the row count and
// a uniform scale that make every bottle fit inside the space the board
// actually has. Without this, later levels push whole rows under the HUD,
// where they can't be seen or tapped.
import { TUBE_H, TUBE_W } from '../theme/theme';

export const CELL_W = TUBE_W + 24; // tube + horizontal breathing room
export const CELL_H = TUBE_H + 50; // tube + headroom for the pour lift
const MAX_ROWS = 4;

/**
 * @returns {{cols: number, rows: number, scale: number}}
 */
export function layoutBoard(count, width, height) {
  let best = { cols: Math.max(1, count), rows: 1, scale: 0 };
  for (let rows = 1; rows <= MAX_ROWS; rows++) {
    const cols = Math.ceil(count / rows);
    if (cols < 1) break;
    const usedRows = Math.ceil(count / cols);
    const scale = Math.min(
      1,
      width / (cols * CELL_W),
      height / (usedRows * CELL_H),
    );
    // Strictly better only: on a tie the layout with fewer rows wins.
    if (scale > best.scale + 0.001) best = { cols, rows: usedRows, scale };
  }
  return best;
}

// Bottle indices split into rows of `cols`, e.g. 9 bottles / 5 cols -> 5 + 4.
export function boardRows(count, cols) {
  const rows = [];
  for (let i = 0; i < count; i += cols) {
    const row = [];
    for (let j = i; j < Math.min(count, i + cols); j++) row.push(j);
    rows.push(row);
  }
  return rows;
}
