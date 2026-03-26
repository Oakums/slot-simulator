export function getCherryPayout(coinBet: number): number {
  if (coinBet === 2) return 7;
  if (coinBet === 3) return 4;
  throw new Error(`Unsupported coin bet for CHERRY payout: ${coinBet}`);
}

export function getCherryPayoutByLineCount(lineCount: number): number {
  if (lineCount === 1) return 2;
  if (lineCount === 2) return 4;
  throw new Error(`Unsupported cherry line count: ${lineCount}`);
}

export function getGrapePayout(coinBet: number): number {
  if (coinBet === 2) return 14;
  if (coinBet === 3) return 8;
  throw new Error(`Unsupported coin bet for GRAPE payout: ${coinBet}`);
}

export function getPierrotPayout(): number {
  return 10;
}

export function getBellPayout(): number {
  return 14;
}

export function getReplayPayout(coinBet: number): number {
  if (coinBet === 1 || coinBet === 2 || coinBet === 3) return coinBet;
  throw new Error(`Unsupported coin bet for REPLAY payout: ${coinBet}`);
}

export function getOneCoinRolePayout(): number {
  return 1;
}

export function getOneCoinBonusAlignPayout(reason: 'GRAPE' | 'REPLAY' | 'CHERRY' | 'BELL' | 'PIERROT' | 'HAZURE'): number {
  if (reason === 'GRAPE') return 8;
  if (reason === 'REPLAY') return 1;
  if (reason === 'CHERRY') return 4;
  if (reason === 'BELL') return 14;
  if (reason === 'PIERROT') return 10;
  return 0;
}
