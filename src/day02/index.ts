import run from "aocrunner";

const DEBUG = true;
const TESTS_ONLY = true;

const log = (...args: unknown[]) => {
	if (DEBUG) console.log(...args);
};

const parseInput = (rawInput: string) => rawInput.split(",");

const isInvalidID = (id: string) => {
	const firstHalf = id.slice(0, id.length / 2);
	const secondHalf = id.slice(id.length / 2);
	return firstHalf === secondHalf;
};

const pattern2 = (s: string) => {
	const n = s.length;
	for (let i = 1; i <= n / 2; i++) {
		if (n % i === 0) {
			const substring = s.slice(0, i);
			let repeated = "";
			for (let j = 0; j < n / i; j++) {
				repeated += substring;
			}
			if (repeated === s) {
				return repeated;
			}
		}
	}
	return false;
};

const range = (first: number, last: number) => {
	const ids = [];
	for (let i = first; i <= last; i++) {
		ids.push(i);
	}
	return ids;
};

const expandRange = (idRange: string) => {
	const [firstID, lastID] = idRange.split("-");
	return range(Number(firstID), Number(lastID));
};

const part1 = (rawInput: string) => {
	const idRanges = parseInput(rawInput);

	return idRanges
		.flatMap(expandRange)
		.filter((id) => isInvalidID(String(id)))
		.reduce((sum, id) => sum + id, 0)
		.toString();
};

const part2 = (rawInput: string) => {
	const input = parseInput(rawInput);

	const ids = [];

	for (const productRange of input) {
		const expandedRange = expandRange(productRange);
		for (const id of expandedRange) {
			const match = pattern2(String(id));
			if (match) {
				ids.push(match);
			}
		}
	}

	return ids.reduce((sum, id) => sum + Number(id), 0).toString();
};

run({
	part1: {
		tests: [
			{
				input: `
        11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124`,
				expected: "1227775554",
			},
		],
		solution: part1,
	},
	part2: {
		tests: [
			{
				input: `
        11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124`,
				expected: "4174379265",
			},
		],
		solution: part2,
	},
	trimTestInputs: true,
	onlyTests: TESTS_ONLY,
});
