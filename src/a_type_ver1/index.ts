import { displayResults } from './features/report/display';
import type { SlotSetting } from './core/config';
import { runSimulation } from './simulation';

export function runATypeSimulation(setting: SlotSetting = 1): void {
  const summary = runSimulation({ setting });
  displayResults(summary);
}