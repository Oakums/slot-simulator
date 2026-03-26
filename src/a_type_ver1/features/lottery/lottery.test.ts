import { afterEach, describe, expect, it, vi } from 'vitest';
import { FLAGS, ONE_COIN_BONUS_ALIGN_FLAGS } from '../../core/config';
import { lottery, lotteryOneCoinBonusAlign } from './lottery';

function mockRand(rand: number): void {
  vi.spyOn(Math, 'random').mockReturnValue(rand / 65536);
}

describe('lottery', () => {
  const ranges = {
    SOLO_BIG_START: 0,
    SOLO_REG_START: FLAGS.SOLO_BIG,
    CHERRY_BIG_START: FLAGS.SOLO_BIG + FLAGS.SOLO_REG,
    CHERRY_REG_START: FLAGS.SOLO_BIG + FLAGS.SOLO_REG + FLAGS.CHERRY_BIG,
    ICHIMAI_A_BIG_START: FLAGS.SOLO_BIG + FLAGS.SOLO_REG + FLAGS.CHERRY_BIG + FLAGS.CHERRY_REG,
    ICHIMAI_B_BIG_START: FLAGS.SOLO_BIG + FLAGS.SOLO_REG + FLAGS.CHERRY_BIG + FLAGS.CHERRY_REG + FLAGS.ICHIMAI_A_BIG,
    ICHIMAI_A_CHERRY_BIG_START:
      FLAGS.SOLO_BIG +
      FLAGS.SOLO_REG +
      FLAGS.CHERRY_BIG +
      FLAGS.CHERRY_REG +
      FLAGS.ICHIMAI_A_BIG +
      FLAGS.ICHIMAI_B_BIG,
    ICHIMAI_B_CHERRY_BIG_START:
      FLAGS.SOLO_BIG +
      FLAGS.SOLO_REG +
      FLAGS.CHERRY_BIG +
      FLAGS.CHERRY_REG +
      FLAGS.ICHIMAI_A_BIG +
      FLAGS.ICHIMAI_B_BIG +
      FLAGS.ICHIMAI_A_CHERRY_BIG,
    CHERRY_ONLY_START:
      FLAGS.SOLO_BIG +
      FLAGS.SOLO_REG +
      FLAGS.CHERRY_BIG +
      FLAGS.CHERRY_REG +
      FLAGS.ICHIMAI_A_BIG +
      FLAGS.ICHIMAI_B_BIG +
      FLAGS.ICHIMAI_A_CHERRY_BIG +
      FLAGS.ICHIMAI_B_CHERRY_BIG,
    GRAPE_START:
      FLAGS.SOLO_BIG +
      FLAGS.SOLO_REG +
      FLAGS.CHERRY_BIG +
      FLAGS.CHERRY_REG +
      FLAGS.ICHIMAI_A_BIG +
      FLAGS.ICHIMAI_B_BIG +
      FLAGS.ICHIMAI_A_CHERRY_BIG +
      FLAGS.ICHIMAI_B_CHERRY_BIG +
      FLAGS.CHERRY_ONLY,
    PIERROT_START:
      FLAGS.SOLO_BIG +
      FLAGS.SOLO_REG +
      FLAGS.CHERRY_BIG +
      FLAGS.CHERRY_REG +
      FLAGS.ICHIMAI_A_BIG +
      FLAGS.ICHIMAI_B_BIG +
      FLAGS.ICHIMAI_A_CHERRY_BIG +
      FLAGS.ICHIMAI_B_CHERRY_BIG +
      FLAGS.CHERRY_ONLY +
      FLAGS.GRAPE,
    BELL_START:
      FLAGS.SOLO_BIG +
      FLAGS.SOLO_REG +
      FLAGS.CHERRY_BIG +
      FLAGS.CHERRY_REG +
      FLAGS.ICHIMAI_A_BIG +
      FLAGS.ICHIMAI_B_BIG +
      FLAGS.ICHIMAI_A_CHERRY_BIG +
      FLAGS.ICHIMAI_B_CHERRY_BIG +
      FLAGS.CHERRY_ONLY +
      FLAGS.GRAPE +
      FLAGS.PIERROT,
    HAZURE_START:
      FLAGS.SOLO_BIG +
      FLAGS.SOLO_REG +
      FLAGS.CHERRY_BIG +
      FLAGS.CHERRY_REG +
      FLAGS.ICHIMAI_A_BIG +
      FLAGS.ICHIMAI_B_BIG +
      FLAGS.ICHIMAI_A_CHERRY_BIG +
      FLAGS.ICHIMAI_B_CHERRY_BIG +
      FLAGS.CHERRY_ONLY +
      FLAGS.GRAPE +
      FLAGS.PIERROT +
      FLAGS.BELL +
      FLAGS.REPLAY,
    REPLAY_START:
      FLAGS.SOLO_BIG +
      FLAGS.SOLO_REG +
      FLAGS.CHERRY_BIG +
      FLAGS.CHERRY_REG +
      FLAGS.ICHIMAI_A_BIG +
      FLAGS.ICHIMAI_B_BIG +
      FLAGS.ICHIMAI_A_CHERRY_BIG +
      FLAGS.ICHIMAI_B_CHERRY_BIG +
      FLAGS.CHERRY_ONLY +
      FLAGS.GRAPE +
      FLAGS.PIERROT +
      FLAGS.BELL,
  };

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns BIG/SOLO at SOLO_BIG range', () => {
    mockRand(ranges.SOLO_BIG_START);
    expect(lottery()).toEqual({ type: 'BIG', reason: 'SOLO' });
  });

  it('returns REG/SOLO at SOLO_REG range', () => {
    mockRand(ranges.SOLO_REG_START);
    expect(lottery()).toEqual({ type: 'REG', reason: 'SOLO' });
  });

  it('returns BIG/CHERRY at CHERRY_BIG range', () => {
    mockRand(ranges.CHERRY_BIG_START);
    expect(lottery()).toEqual({ type: 'BIG', reason: 'CHERRY' });
  });

  it('returns REG/CHERRY at CHERRY_REG range', () => {
    mockRand(ranges.CHERRY_REG_START);
    expect(lottery()).toEqual({ type: 'REG', reason: 'CHERRY' });
  });

  it('returns BIG/ICHIMAI_A at ICHIMAI_A_BIG range', () => {
    mockRand(ranges.ICHIMAI_A_BIG_START);
    expect(lottery()).toEqual({ type: 'BIG', reason: 'ICHIMAI_A' });
  });

  it('returns BIG/ICHIMAI_B at ICHIMAI_B_BIG range', () => {
    mockRand(ranges.ICHIMAI_B_BIG_START);
    expect(lottery()).toEqual({ type: 'BIG', reason: 'ICHIMAI_B' });
  });

  it('returns BIG/ICHIMAI_A_CHERRY at ICHIMAI_A_CHERRY_BIG range', () => {
    mockRand(ranges.ICHIMAI_A_CHERRY_BIG_START);
    expect(lottery()).toEqual({ type: 'BIG', reason: 'ICHIMAI_A_CHERRY' });
  });

  it('returns BIG/ICHIMAI_B_CHERRY at ICHIMAI_B_CHERRY_BIG range', () => {
    mockRand(ranges.ICHIMAI_B_CHERRY_BIG_START);
    expect(lottery()).toEqual({ type: 'BIG', reason: 'ICHIMAI_B_CHERRY' });
  });

  it('returns NONE/CHERRY at CHERRY_ONLY range', () => {
    mockRand(ranges.CHERRY_ONLY_START);
    expect(lottery()).toEqual({ type: 'NONE', reason: 'CHERRY' });
  });

  it('returns NONE/GRAPE at GRAPE range', () => {
    mockRand(ranges.GRAPE_START);
    expect(lottery()).toEqual({ type: 'NONE', reason: 'GRAPE' });
  });

  it('returns NONE/PIERROT at PIERROT range', () => {
    mockRand(ranges.PIERROT_START);
    expect(lottery()).toEqual({ type: 'NONE', reason: 'PIERROT' });
  });

  it('returns NONE/BELL at BELL range', () => {
    mockRand(ranges.BELL_START);
    expect(lottery()).toEqual({ type: 'NONE', reason: 'BELL' });
  });

  it('returns NONE/REPLAY at REPLAY range', () => {
    mockRand(ranges.REPLAY_START);
    expect(lottery()).toEqual({ type: 'NONE', reason: 'REPLAY' });
  });

  it('returns NONE/HAZURE outside all ranges', () => {
    mockRand(ranges.HAZURE_START);
    expect(lottery()).toEqual({ type: 'NONE', reason: 'HAZURE' });
  });
});

describe('lotteryOneCoinBonusAlign', () => {
  const ranges = {
    GRAPE_START: 0,
    REPLAY_START: ONE_COIN_BONUS_ALIGN_FLAGS.GRAPE,
    CHERRY_START: ONE_COIN_BONUS_ALIGN_FLAGS.GRAPE + ONE_COIN_BONUS_ALIGN_FLAGS.REPLAY,
    BELL_START:
      ONE_COIN_BONUS_ALIGN_FLAGS.GRAPE +
      ONE_COIN_BONUS_ALIGN_FLAGS.REPLAY +
      ONE_COIN_BONUS_ALIGN_FLAGS.CHERRY,
    PIERROT_START:
      ONE_COIN_BONUS_ALIGN_FLAGS.GRAPE +
      ONE_COIN_BONUS_ALIGN_FLAGS.REPLAY +
      ONE_COIN_BONUS_ALIGN_FLAGS.CHERRY +
      ONE_COIN_BONUS_ALIGN_FLAGS.BELL,
    HAZURE_START:
      ONE_COIN_BONUS_ALIGN_FLAGS.GRAPE +
      ONE_COIN_BONUS_ALIGN_FLAGS.REPLAY +
      ONE_COIN_BONUS_ALIGN_FLAGS.CHERRY +
      ONE_COIN_BONUS_ALIGN_FLAGS.BELL +
      ONE_COIN_BONUS_ALIGN_FLAGS.PIERROT,
  };

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns GRAPE in GRAPE range', () => {
    mockRand(ranges.GRAPE_START);
    expect(lotteryOneCoinBonusAlign()).toEqual({ reason: 'GRAPE' });
  });

  it('returns REPLAY in REPLAY range', () => {
    mockRand(ranges.REPLAY_START);
    expect(lotteryOneCoinBonusAlign()).toEqual({ reason: 'REPLAY' });
  });

  it('returns CHERRY in CHERRY range', () => {
    mockRand(ranges.CHERRY_START);
    expect(lotteryOneCoinBonusAlign()).toEqual({ reason: 'CHERRY' });
  });

  it('returns BELL in BELL range', () => {
    mockRand(ranges.BELL_START);
    expect(lotteryOneCoinBonusAlign()).toEqual({ reason: 'BELL' });
  });

  it('returns PIERROT in PIERROT range', () => {
    mockRand(ranges.PIERROT_START);
    expect(lotteryOneCoinBonusAlign()).toEqual({ reason: 'PIERROT' });
  });

  it('returns HAZURE outside all ranges', () => {
    mockRand(ranges.HAZURE_START);
    expect(lotteryOneCoinBonusAlign()).toEqual({ reason: 'HAZURE' });
  });
});
