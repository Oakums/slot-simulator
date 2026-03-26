import type { OneCoinBonusAlignFlags, SlotFlags } from './types';

export const TOTAL_GAMES = 3000;
export const RNG_MAX = 65536;
export const BB_PAYOUT_LIMIT = 266;
export const RB_PAYOUT_LIMIT = 98;

// 現在の掛け枚数（2 または 3）
export const COIN_BET: number = 3;

export type SlotSetting = 1 | 2 | 3 | 4 | 5 | 6;
type FlagKey = keyof SlotFlags;
type FlagColumns = Record<FlagKey, Record<SlotSetting, number>>;

// 設定入力カラム（ここに設定1〜6を入力）
// いまは暫定で全設定を設定1相当にしています。
export const FLAG_COLUMNS: FlagColumns = {
  SOLO_BIG: { 1: 155, 2: 157, 3: 160, 4: 164, 5: 176, 6: 190 },
  SOLO_REG: { 1: 105, 2: 115, 3: 125, 4: 135, 5: 146, 6: 157 },
  CHERRY_BIG: { 1: 45, 2: 44, 3: 43, 4: 52, 5: 52, 6: 56 },
  CHERRY_REG: { 1: 60, 2: 68, 3: 77, 4: 81, 5: 90, 6: 105},
  ICHIMAI_A_BIG: { 1: 15, 2: 16, 3: 15, 4: 15, 5: 15, 6: 17 },
  ICHIMAI_B_BIG: { 1: 9, 2: 11, 3: 10, 4: 10, 5: 10, 6: 11 },
  ICHIMAI_A_CHERRY_BIG: { 1: 9, 2: 10, 3: 9, 4: 10, 5: 10, 6: 10 },
  ICHIMAI_B_CHERRY_BIG: { 1: 10, 2: 10, 3: 10, 4: 11, 5: 9, 6: 10 },
  CHERRY_ONLY: { 1: 1059, 2: 1059, 3: 1059, 4: 1059, 5: 1059, 6: 993 },
  GRAPE: { 1: 10815, 2: 10832, 3: 10978, 4: 11222, 5: 11280, 6: 11300 },
  PIERROT: { 1: 99, 2: 99, 3: 99, 4: 99, 5: 99, 6: 99 },
  BELL: { 1: 98, 2: 98, 3: 98, 4: 98, 5: 98, 6: 98 },
  REPLAY: { 1: 8980, 2: 8980, 3: 8980, 4: 8980, 5: 8980, 6: 8980 },
};

function buildFlags(setting: SlotSetting): SlotFlags {
  return {
    SOLO_BIG: FLAG_COLUMNS.SOLO_BIG[setting],
    SOLO_REG: FLAG_COLUMNS.SOLO_REG[setting],
    CHERRY_BIG: FLAG_COLUMNS.CHERRY_BIG[setting],
    CHERRY_REG: FLAG_COLUMNS.CHERRY_REG[setting],
    ICHIMAI_A_BIG: FLAG_COLUMNS.ICHIMAI_A_BIG[setting],
    ICHIMAI_B_BIG: FLAG_COLUMNS.ICHIMAI_B_BIG[setting],
    ICHIMAI_A_CHERRY_BIG: FLAG_COLUMNS.ICHIMAI_A_CHERRY_BIG[setting],
    ICHIMAI_B_CHERRY_BIG: FLAG_COLUMNS.ICHIMAI_B_CHERRY_BIG[setting],
    CHERRY_ONLY: FLAG_COLUMNS.CHERRY_ONLY[setting],
    GRAPE: FLAG_COLUMNS.GRAPE[setting],
    PIERROT: FLAG_COLUMNS.PIERROT[setting],
    BELL: FLAG_COLUMNS.BELL[setting],
    REPLAY: FLAG_COLUMNS.REPLAY[setting],
  };
}

export const SETTING_1_FLAGS: SlotFlags = buildFlags(1);
export const SETTING_2_FLAGS: SlotFlags = buildFlags(2);
export const SETTING_3_FLAGS: SlotFlags = buildFlags(3);
export const SETTING_4_FLAGS: SlotFlags = buildFlags(4);
export const SETTING_5_FLAGS: SlotFlags = buildFlags(5);
export const SETTING_6_FLAGS: SlotFlags = buildFlags(6);

// 互換用: 既存コードが FLAGS を参照しているため設定1をエイリアス
export const FLAGS: SlotFlags = SETTING_1_FLAGS;

// 設定テーブル
export const SETTING_FLAGS: Record<SlotSetting, SlotFlags> = {
  1: SETTING_1_FLAGS,
  2: SETTING_2_FLAGS,
  3: SETTING_3_FLAGS,
  4: SETTING_4_FLAGS,
  5: SETTING_5_FLAGS,
  6: SETTING_6_FLAGS,
};

export function getFlagsBySetting(setting: SlotSetting): SlotFlags {
  return SETTING_FLAGS[setting];
}

// ボーナス成立後の1枚掛け揃えテーブル（全設定共通）
export const ONE_COIN_BONUS_ALIGN_FLAGS: OneCoinBonusAlignFlags = {
  GRAPE: 6363,
  REPLAY: 8980,
  CHERRY: 256,
  BELL: 10,
  PIERROT: 10,
};
