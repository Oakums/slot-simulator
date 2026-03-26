import { describe, expect, it } from 'vitest';
import {
  getBellPayout,
  getCherryPayout,
  getCherryPayoutByLineCount,
  getGrapePayout,
  getOneCoinBonusAlignPayout,
  getOneCoinRolePayout,
  getPierrotPayout,
  getReplayPayout,
} from './payout';

describe('payout', () => {
  it('returns CHERRY payout by coin bet', () => {
    expect(getCherryPayout(2)).toBe(7);
    expect(getCherryPayout(3)).toBe(4);
  });

  it('returns CHERRY payout by line count', () => {
    expect(getCherryPayoutByLineCount(1)).toBe(2);
    expect(getCherryPayoutByLineCount(2)).toBe(4);
    expect(() => getCherryPayoutByLineCount(0)).toThrow();
  });

  it('returns GRAPE payout by coin bet', () => {
    expect(getGrapePayout(2)).toBe(14);
    expect(getGrapePayout(3)).toBe(8);
  });

  it('throws on unsupported coin bet', () => {
    expect(() => getCherryPayout(1)).toThrow();
    expect(() => getGrapePayout(4)).toThrow();
  });

  it('returns fixed payouts for PIERROT and BELL', () => {
    expect(getPierrotPayout()).toBe(10);
    expect(getBellPayout()).toBe(14);
  });

  it('returns REPLAY payout as current bet', () => {
    expect(getReplayPayout(1)).toBe(1);
    expect(getReplayPayout(2)).toBe(2);
    expect(getReplayPayout(3)).toBe(3);
    expect(() => getReplayPayout(4)).toThrow();
  });

  it('returns fixed payout for one-coin roles A/B', () => {
    expect(getOneCoinRolePayout()).toBe(1);
  });

  it('returns one-coin bonus align payout by role', () => {
    expect(getOneCoinBonusAlignPayout('GRAPE')).toBe(8);
    expect(getOneCoinBonusAlignPayout('REPLAY')).toBe(1);
    expect(getOneCoinBonusAlignPayout('CHERRY')).toBe(4);
    expect(getOneCoinBonusAlignPayout('BELL')).toBe(14);
    expect(getOneCoinBonusAlignPayout('PIERROT')).toBe(10);
    expect(getOneCoinBonusAlignPayout('HAZURE')).toBe(0);
  });
});
