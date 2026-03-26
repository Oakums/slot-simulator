import type { SimulationCounts } from '../../core/types';

export function createInitialCounts(): SimulationCounts {
  return {
    big: 0,
    reg: 0,
    cherry: 0,
    cherryBonus: 0,
    ichimaiA: 0,
    ichimaiB: 0,
    ichimaiACherry: 0,
    ichimaiBCherry: 0,
    grape: 0,
    pierrot: 0,
    bell: 0,
    replay: 0,
    stopControlCaught: 0,
    stopControlMissed: 0,
    stopControlMissCherry: 0,
    stopControlMissGrape: 0,
    stopControlMissPierrot: 0,
    stopControlMissBell: 0,
    stopControlMissReplay: 0,
    stopControlMissCherryLossCoins: 0,
    stopControlMissLossCoins: 0,
    bonusGames: 0,
  };
}
