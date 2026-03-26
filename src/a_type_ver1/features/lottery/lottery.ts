import { getFlagsBySetting, ONE_COIN_BONUS_ALIGN_FLAGS, RNG_MAX, type SlotSetting } from '../../core/config';
import type { LotteryResult, OneCoinBonusAlignResult } from '../../core/types';

export function lottery(setting: SlotSetting = 1): LotteryResult {
  const flags = getFlagsBySetting(setting);
  const rand = Math.floor(Math.random() * RNG_MAX);
  let current = 0;

  // 1. ボーナス（単独）
  current += flags.SOLO_BIG;
  if (rand < current) return { type: 'BIG', reason: 'SOLO' };

  current += flags.SOLO_REG;
  if (rand < current) return { type: 'REG', reason: 'SOLO' };

  // 2. ボーナス（チェリー重複）
  current += flags.CHERRY_BIG;
  if (rand < current) return { type: 'BIG', reason: 'CHERRY' };

  current += flags.CHERRY_REG;
  if (rand < current) return { type: 'REG', reason: 'CHERRY' };

  // 2.5 ボーナス（1枚役A/B重複BIG）
  current += flags.ICHIMAI_A_BIG;
  if (rand < current) return { type: 'BIG', reason: 'ICHIMAI_A' };

  current += flags.ICHIMAI_B_BIG;
  if (rand < current) return { type: 'BIG', reason: 'ICHIMAI_B' };

  // 2.6 ボーナス（1枚役A/B + チェリー重複BIG）
  current += flags.ICHIMAI_A_CHERRY_BIG;
  if (rand < current) return { type: 'BIG', reason: 'ICHIMAI_A_CHERRY' };

  current += flags.ICHIMAI_B_CHERRY_BIG;
  if (rand < current) return { type: 'BIG', reason: 'ICHIMAI_B_CHERRY' };

  // 3. 小役（チェリーのみ）
  current += flags.CHERRY_ONLY;
  if (rand < current) return { type: 'NONE', reason: 'CHERRY' };

  // 4. 小役（ぶどう）
  current += flags.GRAPE;
  if (rand < current) return { type: 'NONE', reason: 'GRAPE' };

  // 5. 小役（ピエロ）
  current += flags.PIERROT;
  if (rand < current) return { type: 'NONE', reason: 'PIERROT' };

  // 6. 小役（ベル）
  current += flags.BELL;
  if (rand < current) return { type: 'NONE', reason: 'BELL' };

  // 7. リプレイ
  current += flags.REPLAY;
  if (rand < current) return { type: 'NONE', reason: 'REPLAY' };

  // 8. ハズレ
  return { type: 'NONE', reason: 'HAZURE' };
}

export function lotteryOneCoinBonusAlign(): OneCoinBonusAlignResult {
  const rand = Math.floor(Math.random() * RNG_MAX);
  let current = 0;

  current += ONE_COIN_BONUS_ALIGN_FLAGS.GRAPE;
  if (rand < current) return { reason: 'GRAPE' };

  current += ONE_COIN_BONUS_ALIGN_FLAGS.REPLAY;
  if (rand < current) return { reason: 'REPLAY' };

  current += ONE_COIN_BONUS_ALIGN_FLAGS.CHERRY;
  if (rand < current) return { reason: 'CHERRY' };

  current += ONE_COIN_BONUS_ALIGN_FLAGS.BELL;
  if (rand < current) return { reason: 'BELL' };

  current += ONE_COIN_BONUS_ALIGN_FLAGS.PIERROT;
  if (rand < current) return { reason: 'PIERROT' };

  return { reason: 'HAZURE' };
}
