import { BonusManager } from '../bonus/BonusManager';
import { COIN_BET, TOTAL_GAMES, type SlotSetting } from '../../core/config';
import { LEFT_REEL_LAYOUT, MIDDLE_REEL_LAYOUT, RIGHT_REEL_LAYOUT } from '../../core/constants';
import { lottery, lotteryOneCoinBonusAlign } from '../lottery/lottery';
import { getOneCoinBonusAlignPayout } from '../payout/payout';
import { ReelController } from '../reel/ReelController';
import type { ControllableFlag, LotteryResult, OneCoinBonusAlignResult, SimulationSummary } from '../../core/types';
import { applyLotteryResult } from './applyLotteryResult';
import { createInitialCounts } from './createInitialCounts';

export interface RunSimulationOptions {
  totalGames?: number;
  coinBet?: number;
  setting?: SlotSetting;
  lotteryFn?: () => LotteryResult;
  oneCoinBonusAlignLotteryFn?: () => OneCoinBonusAlignResult;
  isCaughtByStopControlFn?: (winningFlag: ControllableFlag) => boolean;
}

export function runSimulation(options: RunSimulationOptions = {}): SimulationSummary {
  const targetTotalGames = options.totalGames ?? TOTAL_GAMES;
  const coinBet = options.coinBet ?? COIN_BET;
  const setting = options.setting ?? 1;
  const lotteryFn = options.lotteryFn ?? (() => lottery(setting));
  const oneCoinBonusAlignLotteryFn = options.oneCoinBonusAlignLotteryFn ?? lotteryOneCoinBonusAlign;
  const leftReelController = new ReelController(LEFT_REEL_LAYOUT);
  const middleReelController = new ReelController(MIDDLE_REEL_LAYOUT);
  const rightReelController = new ReelController(RIGHT_REEL_LAYOUT);
  const randomPressedPos = (): number => Math.floor(Math.random() * 21) + 1;
  const isCaughtByStopControl = options.isCaughtByStopControlFn ?? ((winningFlag: ControllableFlag): boolean => {
    if (winningFlag === 'GRAPE' || winningFlag === 'REPLAY') {
      return true;
    }

    if (winningFlag === 'CHERRY') {
      return leftReelController.isCaught(randomPressedPos(), 'CHERRY');
    }

    if (winningFlag === 'ICHIMAI_A') {
      return ReelController.hasPatternOnAnyPayline(
        leftReelController,
        middleReelController,
        rightReelController,
        randomPressedPos(),
        randomPressedPos(),
        randomPressedPos(),
        ['BELL', 'BELL', '7'],
      );
    }

    if (winningFlag === 'ICHIMAI_B') {
      return ReelController.hasPatternOnAnyPayline(
        leftReelController,
        middleReelController,
        rightReelController,
        randomPressedPos(),
        randomPressedPos(),
        randomPressedPos(),
        ['PIERROT', '7', 'PIERROT'],
      );
    }

    return ReelController.isWinningOnAnyPayline(
      leftReelController,
      middleReelController,
      rightReelController,
      randomPressedPos(),
      randomPressedPos(),
      randomPressedPos(),
      winningFlag,
    );
  });

  let coinIn = 0;
  let coinOut = 0;
  let playedGames = 0;
  let normalGames = 0;
  const counts = createInitialCounts();
  const bonusManager = new BonusManager();

  while (playedGames < targetTotalGames) {
    coinIn += coinBet;
    playedGames += 1;
    normalGames += 1;
    const result = lotteryFn();

    // ボーナス成立後は1枚掛けで、子役が成立しなくなるまで揃え試行を続ける
    if (result.type === 'BIG' || result.type === 'REG') {
      while (playedGames < targetTotalGames) {
        coinIn += 1;
        playedGames += 1;
        normalGames += 1;

        const alignResult = oneCoinBonusAlignLotteryFn();
        if (alignResult.reason === 'CHERRY') {
          counts.cherry++;
          if (isCaughtByStopControl('CHERRY')) {
            counts.stopControlCaught++;
            coinOut += getOneCoinBonusAlignPayout(alignResult.reason);
          } else {
            counts.stopControlMissed++;
            counts.stopControlMissCherry++;
            counts.stopControlMissCherryLossCoins += getOneCoinBonusAlignPayout(alignResult.reason);
            counts.stopControlMissLossCoins += getOneCoinBonusAlignPayout(alignResult.reason);
          }
        } else if (alignResult.reason === 'GRAPE') {
          counts.grape++;
          counts.stopControlCaught++;
          coinOut += getOneCoinBonusAlignPayout(alignResult.reason);
        } else if (alignResult.reason === 'PIERROT') {
          counts.pierrot++;
          if (isCaughtByStopControl('PIERROT')) {
            counts.stopControlCaught++;
            coinOut += getOneCoinBonusAlignPayout(alignResult.reason);
          } else {
            counts.stopControlMissed++;
            counts.stopControlMissPierrot++;
            counts.stopControlMissLossCoins += getOneCoinBonusAlignPayout(alignResult.reason);
          }
        } else if (alignResult.reason === 'BELL') {
          counts.bell++;
          if (isCaughtByStopControl('BELL')) {
            counts.stopControlCaught++;
            coinOut += getOneCoinBonusAlignPayout(alignResult.reason);
          } else {
            counts.stopControlMissed++;
            counts.stopControlMissBell++;
            counts.stopControlMissLossCoins += getOneCoinBonusAlignPayout(alignResult.reason);
          }
        } else if (alignResult.reason === 'REPLAY') {
          counts.replay++;
          counts.stopControlCaught++;
          coinOut += getOneCoinBonusAlignPayout(alignResult.reason);
        }

        if (alignResult.reason === 'HAZURE') {
          break;
        }
      }
    }

    const remainingGames = targetTotalGames - playedGames;
    const delta = applyLotteryResult(result, counts, bonusManager, coinBet, remainingGames, isCaughtByStopControl);
    coinIn += delta.coinInDelta;
    coinOut += delta.coinOutDelta;
    normalGames += delta.normalGamesDelta;
    playedGames += delta.normalGamesDelta;
    playedGames += delta.bonusGamesDelta;
  }

  return {
    counts,
    totalGames: playedGames,
    normalGames,
    coinIn,
    coinOut,
  };
}
