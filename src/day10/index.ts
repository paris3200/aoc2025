import run from "aocrunner";

const DEBUG = true;
const TESTS_ONLY = true;

const log = (...args: unknown[]) => {
	if (DEBUG) console.log(...args);
};
// target and buttons are bitmasks
type Machine = { target: number; buttons: number[]; joltage: number[] };

const parseInput = (rawInput: string) => {
	const lines = rawInput.split("\n");
	const machines: Machine[] = [];

	lines.forEach((line: string) => {
		const tokens = line.split(" ");
		const lightCount = tokens[0].length - 2;
		const buttons: number[] = [];
		const target = parseLightToken(tokens[0]);
		const joltage = parseJoltageToken(tokens[tokens.length - 1], lightCount);
		for (let i = 1; i < tokens.length - 1; i++) {
			const button = parseButtonToken(tokens[i], lightCount);
			buttons.push(button);
		}

		machines.push({ target, buttons, joltage });
	});
	return machines;
};

const parseLightToken = (token: string): number => {
	token = token.slice(1, -1);
	let bits = token.replace(/#/g, "1");
	bits = bits.replace(/\./g, "0");
	return parseInt(bits, 2);
};

const parseButtonToken = (token: string, lightCount: number): number => {
	const button = Array.from({ length: lightCount }, () => 0);
	const inputs = token.slice(1, -1).split(",");
	for (const input of inputs) {
		button[Number(input)] += 1;
	}
	return parseInt(button.join(""), 2);
};

const parseJoltageToken = (token: string, lightCount: number): number[] => {
	const inputs = token.slice(1, -1).split(",");
	const jolts = Array.from({ length: lightCount }, () => 0);
	for (let i = 0; i < inputs.length; i++) {
		jolts[i] = Number(inputs[i]);
	}
	return jolts;
};

const minPresses = (machine: Machine): number => {
	const buttons = machine.buttons;
	const visited = new Set<number>();
	const initialState = 0;
	const queue: Array<{ state: number; presses: number }> = [
		{
			state: initialState,
			presses: 0,
		},
	];

	visited.add(initialState);

	while (queue.length > 0) {
		const item = queue.shift();
		if (!item) break;
		const { state, presses } = item;

		if (state === machine.target) {
			return presses;
		}

		buttons.forEach((button) => {
			const newState = state ^ button;
			if (!visited.has(newState)) {
				visited.add(newState);
				queue.push({ state: newState, presses: presses + 1 });
			}
		});
	}

	return -1;
};

const part1 = (rawInput: string) => {
	const machines = parseInput(rawInput);

	return machines
		.map(minPresses)
		.reduce((sum, presses) => sum + presses, 0)
		.toString();
};

const increaseJoltage = (state: number[], button: number[]): number[] => {
	return state.map((s, i) => {
		if (button[i] === 1) {
			return s + 1;
		}
		return s;
	});
};

// Give a list of buttons, list every set of them
const allButtonSets = (buttons: number[]): number[][] => {
	const subsets: number[][] = [[]];

	for (const button of buttons) {
		const currentLength = subsets.length;
		for (let i = 0; i < currentLength; i++) {
			subsets.push([...subsets[i], button]);
		}
	}
	return subsets;
};

const part2 = (rawInput: string) => {
	const machines = parseInput(rawInput);
	// log("Machine", machines[0]);
	const buttonGroups = allButtonSets(machines[0].buttons);
	console.log("joltage", machines[0].joltage);
	const joltagePattern = parseInt(
		machines[0].joltage.map((num) => num % 2).join(""),
		2,
	);

	console.log("joltagePattern", joltagePattern);
	const matches = [];
	for (const group of buttonGroups) {
		let pattern = 0;
		for (const button of group) {
			pattern = pattern ^ button;
		}
		// log(
		// 	group.map((b) => b.toString(2)),
		// 	"→",
		// 	pattern.toString(2),
		// );
		if (pattern === joltagePattern) {
			matches.push(group);
		}
	}
	log("Matches", matches);

	return "";
};

run({
	part1: {
		tests: [
			{
				input: `
          [.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}
          [...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}
          [.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}
        `,
				expected: "7",
			},
		],
		solution: part1,
	},
	part2: {
		tests: [
			{
				input: `
          [.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}
          [...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}
          [.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}
`,
				expected: "33",
			},
		],
		solution: part2,
	},
	trimTestInputs: true,
	onlyTests: TESTS_ONLY,
});
