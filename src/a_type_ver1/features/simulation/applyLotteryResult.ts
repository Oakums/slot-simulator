import { BonusManager } from '../bonus/BonusManager';
import {
  getBellPayout,
  getCherryPayoutByLineCount,
  getGrapePayout,
  getOneCoinRolePayout,
  getPierrotPayout,
  getReplayPayout,
} from '../payout/payout';
import type { ControllableFlag, LotteryResult, SimulationCounts } from '../../core/types';

export interface SpinDelta {
  coinInDelta: number;
  coinOutDelta: number;
  normalGamesDelta: number;
  bonusGamesDelta: number;
}

export function applyLotteryResult(
  result: LotteryResult,
  counts: SimulationCounts,
  bonusManager: BonusManager,
  coinBet: number,
  remainingGames: number,
  isCaughtByStopControl: (winningFlag: ControllableFlag) => boolean = () => true,
): SpinDelta {
  let coinInDelta = 0;
  let coinOutDelta = 0;
  let normalGamesDelta = 0;
  let bonusGamesDelta = 0;

  switch (result.type) {
    case 'BIG':
      counts.big++;
      if (result.reason === 'CHERRY') {
        counts.cherry++;
        counts.cherryBonus++;
        if (isCaughtByStopControl('CHERRY')) {
          counts.stopControlCaught++;
          coinOutDelta += getCherryPayoutByLineCount(2);
        } else {
          counts.stopControlMissed++;
          counts.stopControlMissCherry++;
          counts.stopControlMissCherryLossCoins += getCherryPayoutByLineCount(2);
          counts.stopControlMissLossCoins += getCherryPayoutByLineCount(2);
        }
      } else if (result.reason === 'ICHIMAI_A') {
        counts.ichimaiA++;
        if (isCaughtByStopControl('ICHIMAI_A')) {
          coinOutDelta += getOneCoinRolePayout();
        }
      } else if (result.reason === 'ICHIMAI_B') {
        counts.ichimaiB++;
        if (isCaughtByStopControl('ICHIMAI_B')) {
          coinOutDelta += getOneCoinRolePayout();
        }
      } else if (result.reason === 'ICHIMAI_A_CHERRY') {
        counts.ichimaiA++;
        counts.ichimaiACherry++;
        counts.cherry++;
        counts.cherryBonus++;

        // 重複時はチェリー奪取を優先し、不可なら1枚役Aをフォロー
        if (isCaughtByStopControl('CHERRY')) {
          counts.stopControlCaught++;
          coinOutDelta += getCherryPayoutByLineCount(1);
        } else {
          counts.stopControlMissed++;
          counts.stopControlMissCherry++;
          counts.stopControlMissCherryLossCoins += getCherryPayoutByLineCount(1);
          counts.stopControlMissLossCoins += getCherryPayoutByLineCount(1);
          if (isCaughtByStopControl('ICHIMAI_A')) {
            coinOutDelta += getOneCoinRolePayout();
          }
        }
      } else if (result.reason === 'ICHIMAI_B_CHERRY') {
        counts.ichimaiB++;
        counts.ichimaiBCherry++;
        counts.cherry++;
        counts.cherryBonus++;

        // 重複時はチェリー奪取を優先し、不可なら1枚役Bをフォロー
        if (isCaughtByStopControl('CHERRY')) {
          counts.stopControlCaught++;
          coinOutDelta += getCherryPayoutByLineCount(1);
        } else {
          counts.stopControlMissed++;
          counts.stopControlMissCherry++;
          counts.stopControlMissCherryLossCoins += getCherryPayoutByLineCount(1);
          counts.stopControlMissLossCoins += getCherryPayoutByLineCount(1);
          if (isCaughtByStopControl('ICHIMAI_B')) {
            coinOutDelta += getOneCoinRolePayout();
          }
        }
      }

      bonusManager.startBonus('BB');
      {
        const bonus = bonusManager.consumeUpTo(Math.max(remainingGames, 0));
        coinInDelta += bonus.coinIn;
        coinOutDelta += bonus.coinOut;
        counts.bonusGames += bonus.bonusGames;
        bonusGamesDelta += bonus.bonusGames;
      }
      break;
    case 'REG':
      counts.reg++;
      if (result.reason === 'CHERRY') {
        counts.cherry++;
        counts.cherryBonus++;
        if (isCaughtByStopControl('CHERRY')) {
          counts.stopControlCaught++;
          coinOutDelta += getCherryPayoutByLineCount(2);
        } else {
          counts.stopControlMissed++;
          counts.stopControlMissCherry++;
          counts.stopControlMissCherryLossCoins += getCherryPayoutByLineCount(2);
          counts.stopControlMissLossCoins += getCherryPayoutByLineCount(2);
        }
      }

      bonusManager.startBonus('RB');
      {
        const bonus = bonusManager.consumeUpTo(Math.max(remainingGames, 0));
        coinInDelta += bonus.coinIn;
        coinOutDelta += bonus.coinOut;
        counts.bonusGames += bonus.bonusGames;
        bonusGamesDelta += bonus.bonusGames;
      }
      break;
    case 'NONE':
      if (result.reason === 'CHERRY') {
        counts.cherry++;
        if (isCaughtByStopControl('CHERRY')) {
          counts.stopControlCaught++;
          coinOutDelta += getCherryPayoutByLineCount(2);
        } else {
          counts.stopControlMissed++;
          counts.stopControlMissCherry++;
          counts.stopControlMissCherryLossCoins += getCherryPayoutByLineCount(2);
          counts.stopControlMissLossCoins += getCherryPayoutByLineCount(2);
        }
      } else if (result.reason === 'GRAPE') {
        counts.grape++;
        counts.stopControlCaught++;
        coinOutDelta += getGrapePayout(coinBet);
      } else if (result.reason === 'PIERROT') {
        counts.pierrot++;
        if (isCaughtByStopControl('PIERROT')) {
          counts.stopControlCaught++;
          coinOutDelta += getPierrotPayout();
        } else {
          counts.stopControlMissed++;
          counts.stopControlMissPierrot++;
          counts.stopControlMissLossCoins += getPierrotPayout();
        }
      } else if (result.reason === 'BELL') {
        counts.bell++;
        if (isCaughtByStopControl('BELL')) {
          counts.stopControlCaught++;
          coinOutDelta += getBellPayout();
        } else {
          counts.stopControlMissed++;
          counts.stopControlMissBell++;
          counts.stopControlMissLossCoins += getBellPayout();
        }
      } else if (result.reason === 'REPLAY') {
        counts.replay++;
        counts.stopControlCaught++;
        coinOutDelta += getReplayPayout(coinBet);
      }
      break;
  }

  return { coinInDelta, coinOutDelta, normalGamesDelta, bonusGamesDelta };
}
