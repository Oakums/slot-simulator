import type { SlotSetting } from './a_type_ver1/core/config';
import { runATypeSimulation } from './a_type_ver1/index';
import { runCTypeSimulationEntry } from './c_type_ver1/index';

type Launcher = 'a' | 'a1' | 'c' | 'c1';

function parseSettingArg(rawArg: string | undefined): SlotSetting {
	if (rawArg === undefined) {
		return 1;
	}

	const parsed = Number.parseInt(rawArg, 10);
	if (parsed >= 1 && parsed <= 6) {
		return parsed as SlotSetting;
	}

	throw new Error(`Invalid setting argument: "${rawArg}". Use a number from 1 to 6.`);
}

function parseLauncher(rawArg: string | undefined): Launcher {
	if (rawArg === undefined) {
		return 'a1';
	}

	const normalized = rawArg.toLowerCase();
	if (normalized === 'a' || normalized === 'a1' || normalized === 'c' || normalized === 'c1') {
		return normalized;
	}

	throw new Error(`Invalid launcher: "${rawArg}". Use one of: a, a1, c, c1.`);
}

const firstArg = process.argv[2];
const secondArg = process.argv[3];

// Backward compatibility: allow `npm start -- 6` as A-type setting shorthand.
if (firstArg !== undefined && /^\d+$/.test(firstArg)) {
	runATypeSimulation(parseSettingArg(firstArg));
} else {
	const launcher = parseLauncher(firstArg);
	const setting = parseSettingArg(secondArg);

	if (launcher === 'a' || launcher === 'a1') {
		runATypeSimulation(setting);
	} else {
		runCTypeSimulationEntry(setting);
	}
}
