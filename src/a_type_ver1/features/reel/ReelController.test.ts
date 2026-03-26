import { describe, expect, it } from 'vitest';
import { LEFT_REEL_LAYOUT, MIDDLE_REEL_LAYOUT, RIGHT_REEL_LAYOUT } from '../../core/constants';
import { calculateSlideResult, ReelController } from './ReelController';

describe('ReelController', () => {
  it('returns 0 when pressed position is already winning symbol', () => {
    const controller = new ReelController(LEFT_REEL_LAYOUT);
    expect(controller.getSlideCount(3, 'GRAPE')).toBe(0);
  });

  it('returns slide count when winning symbol is found within 4 steps', () => {
    const controller = new ReelController(LEFT_REEL_LAYOUT);
    expect(controller.getSlideCount(1, 'GRAPE')).toBe(2);
  });

  it('handles circular reel positions with modulo', () => {
    const layout = ['A', 'B', 'C', 'D', 'E'];
    const controller = new ReelController(layout);
    expect(controller.getSlideCount(5, 'B')).toBe(2);
  });

  it('returns 0 and miss when winning symbol is not found within 4 steps', () => {
    const result = calculateSlideResult(LEFT_REEL_LAYOUT, 4, '7', 4);
    expect(result).toEqual({ slideCount: 0, isCaught: false });
  });

  it('throws on out-of-range pressed position', () => {
    const controller = new ReelController(LEFT_REEL_LAYOUT);
    expect(() => controller.getSlideCount(0, 'GRAPE')).toThrow();
    expect(() => controller.getSlideCount(22, 'GRAPE')).toThrow();
  });

  it('returns stop index based on pressed position and slide count', () => {
    const controller = new ReelController(LEFT_REEL_LAYOUT);
    // pos1->GRAPE is +2 slide, stop index should be 2 (0-based)
    expect(controller.getStopIndex(1, 'GRAPE')).toBe(2);
  });

  it('judges any of 5 paylines as win', () => {
    const left = new ReelController(LEFT_REEL_LAYOUT);
    const middle = new ReelController(MIDDLE_REEL_LAYOUT);
    const right = new ReelController(RIGHT_REEL_LAYOUT);

    expect(ReelController.isWinningOnAnyPayline(left, middle, right, 1, 1, 1, 'GRAPE')).toBe(true);
  });

  it('supports right-up diagonal line', () => {
    const left = new ReelController(['A', 'X', 'A']);
    const middle = new ReelController(['X', 'A', 'X']);
    const right = new ReelController(['A', 'X', 'A']);

    // stop at middle on all reels -> left bottom/right top are A, center is A
    expect(ReelController.isWinningOnAnyPayline(left, middle, right, 2, 2, 2, 'A')).toBe(true);
  });

  it('returns false when no line matches', () => {
    const left = new ReelController(['A', 'B', 'C']);
    const middle = new ReelController(['D', 'E', 'F']);
    const right = new ReelController(['G', 'H', 'I']);

    expect(ReelController.isWinningOnAnyPayline(left, middle, right, 1, 1, 1, 'A')).toBe(false);
  });

  it('matches one-coin A pattern (BELL,BELL,7) on paylines', () => {
    const left = new ReelController(LEFT_REEL_LAYOUT);
    const middle = new ReelController(MIDDLE_REEL_LAYOUT);
    const right = new ReelController(RIGHT_REEL_LAYOUT);

    let found = false;
    for (let l = 1; l <= 21 && !found; l += 1) {
      for (let m = 1; m <= 21 && !found; m += 1) {
        for (let r = 1; r <= 21 && !found; r += 1) {
          found = ReelController.hasPatternOnAnyPayline(left, middle, right, l, m, r, ['BELL', 'BELL', '7']);
        }
      }
    }

    expect(found).toBe(true);
  });

  it('matches one-coin B pattern (PIERROT,7,PIERROT) on paylines', () => {
    const left = new ReelController(LEFT_REEL_LAYOUT);
    const middle = new ReelController(MIDDLE_REEL_LAYOUT);
    const right = new ReelController(RIGHT_REEL_LAYOUT);

    let found = false;
    for (let l = 1; l <= 21 && !found; l += 1) {
      for (let m = 1; m <= 21 && !found; m += 1) {
        for (let r = 1; r <= 21 && !found; r += 1) {
          found = ReelController.hasPatternOnAnyPayline(left, middle, right, l, m, r, ['PIERROT', '7', 'PIERROT']);
        }
      }
    }

    expect(found).toBe(true);
  });
});
