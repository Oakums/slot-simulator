export type GameState = 'NORMAL' | 'BB_CONTINUOUS' | 'RB_SPECIAL';
export type BonusType = 'BB' | 'RB';
export type ControllableFlag = 'CHERRY' | 'GRAPE' | 'PIERROT' | 'BELL' | 'REPLAY' | 'ICHIMAI_A' | 'ICHIMAI_B';

export interface SlotFlags {
  SOLO_BIG: number;
  SOLO_REG: number;
  CHERRY_BIG: number;
  CHERRY_REG: number;
  ICHIMAI_A_BIG: number;
  ICHIMAI_B_BIG: number;
  ICHIMAI_A_CHERRY_BIG: number;
  ICHIMAI_B_CHERRY_BIG: number;
  CHERRY_ONLY: number;
  GRAPE: number;
  PIERROT: number;
  BELL: number;
  REPLAY: number;
}

export interface OneCoinBonusAlignFlags {
  GRAPE: number;
  REPLAY: number;
  CHERRY: number;
  BELL: number;
  PIERROT: number;
}

export interface LotteryResult {
  type: 'BIG' | 'REG' | 'NONE';
  reason:
    | 'SOLO'
    | 'CHERRY'
    | 'ICHIMAI_A'
    | 'ICHIMAI_B'
    | 'ICHIMAI_A_CHERRY'
    | 'ICHIMAI_B_CHERRY'
    | 'GRAPE'
    | 'PIERROT'
    | 'BELL'
    | 'REPLAY'
    | 'HAZURE';
}

export interface OneCoinBonusAlignResult {
  reason: 'GRAPE' | 'REPLAY' | 'CHERRY' | 'BELL' | 'PIERROT' | 'HAZURE';
}

export interface BonusStepResult {
  coinIn: number;
  coinOut: number;
  state: GameState;
  jacCount: number;
  remainingPay: number;
}

export interface BonusConsumeResult {
  coinIn: number;
  coinOut: number;
  bonusGames: number;
}

export interface SimulationCounts {
  big: number;
  reg: number;
  cherry: number;
  cherryBonus: number;
  ichimaiA: number;
  ichimaiB: number;
  ichimaiACherry: number;
  ichimaiBCherry: number;
  grape: number;
  pierrot: number;
  bell: number;
  replay: number;
  stopControlCaught: number;
  stopControlMissed: number;
  stopControlMissCherry: number;
  stopControlMissGrape: number;
  stopControlMissPierrot: number;
  stopControlMissBell: number;
  stopControlMissReplay: number;
  stopControlMissCherryLossCoins: number;
  stopControlMissLossCoins: number;
  bonusGames: number;
}

export interface SimulationSummary {
  counts: SimulationCounts;
  totalGames: number;
  normalGames: number;
  coinIn: number;
  coinOut: number;
}
