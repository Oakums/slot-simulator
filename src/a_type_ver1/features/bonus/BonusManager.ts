import { BB_PAYOUT_LIMIT, RB_PAYOUT_LIMIT } from '../../core/config';
import type { BonusConsumeResult, BonusStepResult, BonusType, GameState } from '../../core/types';

export class BonusManager {
  public state: GameState = 'NORMAL';
  // BB連続作動中は残りのRB作動回数、RB単体中は1から0へ減る。
  public jacCount = 0;
  public remainingPay = 0;
  private payoutLimit = 0;
  private totalPayout = 0;

  startBonus(type: BonusType): void {
    // RBを第一種特別役物の作動単位として扱い、BBはその連続作動装置として扱う。
    this.state = type === 'BB' ? 'BB_CONTINUOUS' : 'RB_SPECIAL';
    this.jacCount = type === 'BB' ? 3 : 1;
    this.remainingPay = 12;
    this.payoutLimit = type === 'BB' ? BB_PAYOUT_LIMIT : RB_PAYOUT_LIMIT;
    this.totalPayout = 0;
  }

  playOneBonusGame(): BonusStepResult {
    if (this.state === 'NORMAL') {
      throw new Error('Bonus is not active.');
    }

    // ボーナス中は2枚掛けでぶどう揃い（14枚払い出し）
    const coinIn = 2;
    const coinOut = 14;
    this.totalPayout += coinOut;

    this.remainingPay -= 1;

    if (this.remainingPay === 0) {
      this.jacCount -= 1;
      if (this.jacCount === 0) {
        this.state = 'NORMAL';
      } else {
        // BB連続作動中は次のRB作動へシームレス遷移する。
        this.remainingPay = 12;
      }
    }

    // BB: 266枚超 / RB: 98枚超 で終了（例: BBは280枚で終了）
    if (this.totalPayout > this.payoutLimit) {
      this.state = 'NORMAL';
      this.jacCount = 0;
      this.remainingPay = 0;
    }

    return {
      coinIn,
      coinOut,
      state: this.state,
      jacCount: this.jacCount,
      remainingPay: this.remainingPay,
    };
  }

  consumeUpTo(maxGames: number): BonusConsumeResult {
    let coinIn = 0;
    let coinOut = 0;
    let bonusGames = 0;

    while (this.state !== 'NORMAL' && bonusGames < maxGames) {
      const result = this.playOneBonusGame();
      coinIn += result.coinIn;
      coinOut += result.coinOut;
      bonusGames += 1;
    }

    return { coinIn, coinOut, bonusGames };
  }

  consumeAll(): BonusConsumeResult {
    return this.consumeUpTo(Number.POSITIVE_INFINITY);
  }
}
