import { describe, expect, it } from 'vitest';
import { LEFT_REEL_LAYOUT, MIDDLE_REEL_LAYOUT, RIGHT_REEL_LAYOUT } from './constants';

describe('reel layouts', () => {
  it('defines left reel with 21 symbols and requested positions', () => {
    expect(LEFT_REEL_LAYOUT).toHaveLength(21);

    const expected: Array<[number, string]> = [
      [1, 'BELL'],
      [2, 'REPLAY'],
      [3, 'GRAPE'],
      [4, 'CHERRY'],
      [5, 'GRAPE'],
      [6, 'REPLAY'],
      [7, 'BAR'],
      [8, 'GRAPE'],
      [9, 'PIERROT'],
      [10, 'REPLAY'],
      [11, 'BELL'],
      [12, 'GRAPE'],
      [13, 'BAR'],
      [14, 'PIERROT'],
      [15, 'REPLAY'],
      [16, 'GRAPE'],
      [17, 'CHERRY'],
      [18, 'GRAPE'],
      [19, 'REPLAY'],
      [20, '7'],
      [21, 'GRAPE'],
    ];

    for (const [position, symbol] of expected) {
      expect(LEFT_REEL_LAYOUT[position - 1]).toBe(symbol);
    }
  });

  it('defines middle reel with requested positions', () => {
    expect(MIDDLE_REEL_LAYOUT).toHaveLength(21);

    const expectedMiddle: Array<[number, string]> = [
      [1, 'CHERRY'],
      [2, 'GRAPE'],
      [3, 'BELL'],
      [4, 'REPLAY'],
      [5, 'CHERRY'],
      [6, 'GRAPE'],
      [7, '7'],
      [8, 'REPLAY'],
      [9, 'CHERRY'],
      [10, 'GRAPE'],
      [11, 'BELL'],
      [12, 'REPLAY'],
      [13, 'CHERRY'],
      [14, 'GRAPE'],
      [15, 'BAR'],
      [16, 'REPLAY'],
      [17, 'CHERRY'],
      [18, 'PIERROT'],
      [19, 'GRAPE'],
      [20, '7'],
      [21, 'REPLAY'],
    ];

    for (const [position, symbol] of expectedMiddle) {
      expect(MIDDLE_REEL_LAYOUT[position - 1]).toBe(symbol);
    }
  });

  it('defines right reel with requested positions', () => {
    expect(RIGHT_REEL_LAYOUT).toHaveLength(21);

    const expectedRight: Array<[number, string]> = [
      [1, 'GRAPE'],
      [2, 'REPLAY'],
      [3, 'PIERROT'],
      [4, 'BELL'],
      [5, 'GRAPE'],
      [6, 'REPLAY'],
      [7, 'PIERROT'],
      [8, 'BELL'],
      [9, 'GRAPE'],
      [10, 'REPLAY'],
      [11, 'PIERROT'],
      [12, 'BELL'],
      [13, 'GRAPE'],
      [14, 'REPLAY'],
      [15, 'PIERROT'],
      [16, 'BELL'],
      [17, 'GRAPE'],
      [18, 'REPLAY'],
      [19, 'BAR'],
      [20, '7'],
      [21, 'BELL'],
    ];

    for (const [position, symbol] of expectedRight) {
      expect(RIGHT_REEL_LAYOUT[position - 1]).toBe(symbol);
    }
  });
});
