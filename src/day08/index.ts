import run from "aocrunner";

const DEBUG = true;
const TESTS_ONLY = false;

type Point = {
	x: number;
	y: number;
	z: number;
};

const log = (...args: unknown[]) => {
	if (DEBUG) console.log(...args);
};

const pointKey = (p: Point): string => `${p.x},${p.y},${p.z}`;

const parseInput = (rawInput: string) => {
	const lines = rawInput.split("\n");
	const points: Point[] = [];
	lines.forEach((line) => {
		const coords = line.split(",").map(Number);
		points.push({ x: coords[0], y: coords[1], z: coords[2] } as Point);
	});

	return points;
};

const distance = (p1: Point, p2: Point): number => {
	const dx = p1.x - p2.x;
	const dy = p1.y - p2.y;
	const dz = p1.z - p2.z;
	return Math.sqrt(dx * dx + dy * dy + dz * dz);
};

// Union-Find helper functions
const findRoot = (key: string, parent: Map<string, string>): string => {
	const parentKey = parent.get(key);
	if (parentKey === key || parentKey === undefined) {
		return key;
	}
	// Path compression
	const root = findRoot(parentKey, parent);
	parent.set(key, root);
	return root;
};

// Merge the circuits containing key1 and key2
const connect = (
	key1: string,
	key2: string,
	parent: Map<string, string>,
): boolean => {
	const root1 = findRoot(key1, parent);
	const root2 = findRoot(key2, parent);

	if (root1 === root2) return false;
	parent.set(root1, root2);
	return true;
};

type Pair = { key1: string; key2: string; dist: number };

// Every pair of points exactly once, closest first.
const sortedPairs = (points: Point[]): Pair[] => {
	const pairs: Pair[] = [];

	for (let i = 0; i < points.length; i++) {
		const pt1 = points[i];
		for (let j = i + 1; j < points.length; j++) {
			const pt2 = points[j];
			pairs.push({
				key1: pointKey(pt1),
				key2: pointKey(pt2),
				dist: distance(pt1, pt2),
			});
		}
	}

	return pairs.sort((a, b) => a.dist - b.dist);
};

// How many boxes are in each circuit, e.g. [5, 4, 2, 2, 1, ...]
const circuitSizes = (
	points: Point[],
	parent: Map<string, string>,
): number[] => {
	const sizes = new Map<string, number>(); // root key → box count
	for (const point of points) {
		const root = findRoot(pointKey(point), parent);
		sizes.set(root, (sizes.get(root) ?? 0) + 1);
	}
	return Array.from(sizes.values());
};

const part1 = (rawInput: string) => {
	const points = parseInput(rawInput);
	const pairs = sortedPairs(points);
	const connections = points.length === 20 ? 10 : 1000;

	// Initialize Union-Find for all points
	const parent = new Map<string, string>();
	points.forEach((p) => {
		const key = pointKey(p);
		parent.set(key, key);
	});

	// Find connections and connect the points
	for (let i = 0; i < connections; i++) {
		const { key1, key2 } = pairs[i];
		connect(key1, key2, parent);
	}

	// Get the size of all circuits.
	const sizes = circuitSizes(points, parent);

	return sizes
		.sort((a, b) => b - a)
		.slice(0, 3)
		.reduce((product, size) => product * size)
		.toString();
};

const xOf = (key: string) => Number(key.split(",")[0]);
const part2 = (rawInput: string) => {
	const points = parseInput(rawInput);
	const pairs = sortedPairs(points);

	// Initialize Union-Find for all points
	const parent = new Map<string, string>();
	points.forEach((p) => {
		const key = pointKey(p);
		parent.set(key, key);
	});

	let circuits = points.length; // every box starts as its own circuit

	for (const { key1, key2 } of pairs) {
		if (connect(key1, key2, parent)) {
			circuits -= 1;
		}
		if (circuits === 1) {
			return (xOf(key1) * xOf(key2)).toString();
		}
		// log({ key1, key2, circuits });
	}

	return "no single circuit"; // shouldn't get here
};

run({
	part1: {
		tests: [
			{
				input: `
			162,817,812
			57,618,57
			906,360,560
			592,479,940
			352,342,300
			466,668,158
			542,29,236
			431,825,988
			739,650,466
			52,470,668
			216,146,977
			819,987,18
			117,168,530
			805,96,715
			346,949,466
			970,615,88
			941,993,340
			862,61,35
			984,92,344
			425,690,689
			`,
				expected: "40",
			},
		],
		solution: part1,
	},
	part2: {
		tests: [
			{
				input: `
			162,817,812
			57,618,57
			906,360,560
			592,479,940
			352,342,300
			466,668,158
			542,29,236
			431,825,988
			739,650,466
			52,470,668
			216,146,977
			819,987,18
			117,168,530
			805,96,715
			346,949,466
			970,615,88
			941,993,340
			862,61,35
			984,92,344
			425,690,689
			`,
				expected: "25272",
			},
			// {
			//   input: ``,
			//   expected: "",
			// },
		],
		solution: part2,
	},
	trimTestInputs: true,
	onlyTests: TESTS_ONLY,
});
