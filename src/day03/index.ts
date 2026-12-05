import run from "aocrunner";

const TESTS_ONLY = false;

const parseInput = (rawInput: string) => {
	return rawInput.split("\n").map((line) => line.split("").map(Number));
};

// Pick `connections` digits left to right, each time taking the largest digit
// that still leaves enough digits after it for the remaining picks.
const getLargestJoltage = (bank: number[], connections: number): number => {
	const result: number[] = [];

	let start = 0;
	for (let remaining = connections - 1; remaining >= 0; remaining--) {
		let best = 0;
		for (let i = start; i < bank.length - remaining; i++) {
			if (bank[i] > best) {
				best = bank[i];
				start = i;
			}
		}
		result.push(best);
		start++;
	}

	return Number(result.join(""));
};

const part1 = (rawInput: string) => {
	const batteryBanks = parseInput(rawInput);

	return batteryBanks
		.map((bank) => getLargestJoltage(bank, 2))
		.reduce((totalJoltage, jolt) => totalJoltage + jolt, 0)
		.toString();
};

const part2 = (rawInput: string) => {
	const batteryBanks = parseInput(rawInput);

	return batteryBanks
		.map((bank) => getLargestJoltage(bank, 12))
		.reduce((totalJoltage, jolt) => totalJoltage + jolt, 0)
		.toString();
};

run({
	part1: {
		tests: [
			{
				input: `
          987654321111111
          811111111111119
          234234234234278
          818181911112111
`,
				expected: "357",
			},
		],
		solution: part1,
	},
	part2: {
		tests: [
			{
				input: `
          987654321111111
          811111111111119
          234234234234278
          818181911112111
`,
				expected: "3121910778619",
			},
		],
		solution: part2,
	},
	trimTestInputs: true,
	onlyTests: TESTS_ONLY,
});
