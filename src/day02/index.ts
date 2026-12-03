import run from "aocrunner";

const DEBUG = false;
const TESTS_ONLY = false;

const log = (...args: unknown[]) => {
	if (DEBUG) console.log(...args);
};

type IDCheck = (id: string) => boolean;

const parseInput = (rawInput: string) => rawInput.split(",");

const isIDRepeatedTwice: IDCheck = (id) => {
	const firstHalf = id.slice(0, id.length / 2);
	const secondHalf = id.slice(id.length / 2);
	return firstHalf === secondHalf;
};

const isIDRepeatedAtLeastTwice: IDCheck = (id) => {
	const idLength = id.length;
	for (
		let sequenceLength = 1;
		sequenceLength <= idLength / 2;
		sequenceLength++
	) {
		if (idLength % sequenceLength === 0) {
			const sequence = id.slice(0, sequenceLength);
			const repeated = sequence.repeat(idLength / sequenceLength);
			if (repeated === id) {
				return true;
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

const sumInvalidIDs = (idRanges: string[], isInvalidID: IDCheck) => {
	return idRanges
		.flatMap(expandRange)
		.filter((id) => isInvalidID(String(id)))
		.reduce((sum, id) => sum + id, 0)
		.toString();
};

const part1 = (rawInput: string) => {
	const idRanges = parseInput(rawInput);
	return sumInvalidIDs(idRanges, isIDRepeatedTwice);
};

const part2 = (rawInput: string) => {
	const idRanges = parseInput(rawInput);
	return sumInvalidIDs(idRanges, isIDRepeatedAtLeastTwice);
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
