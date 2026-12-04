import run from "aocrunner";

const TESTS_ONLY = false;

type Point = {
	x: number;
	y: number;
};

type Edge = [Point, Point];
type Rect = { minX: number; maxX: number; minY: number; maxY: number };

const parseInput = (rawInput: string): Point[] => {
	return rawInput.split("\n").map((line) => {
		const [x, y] = line.split(",").map(Number);
		return { x, y };
	});
};

// +1 on each side to be inclusive of end points
const getArea = (p1: Point, p2: Point): number => {
	const dx = Math.abs(p1.x - p2.x) + 1;
	const dy = Math.abs(p1.y - p2.y) + 1;
	return dx * dy;
};

const getEdges = (points: Point[]) => {
	const edges: Edge[] = [];
	for (let i = 0; i < points.length; i++) {
		// [i+1] % points.length allows wrapping back to beginning
		edges.push([points[i], points[(i + 1) % points.length]]);
	}
	return edges;
};

// The rectangle with p1 and p2 as opposite corners, described by its sides.
const toRect = (p1: Point, p2: Point): Rect => {
	return {
		minX: Math.min(p1.x, p2.x),
		maxX: Math.max(p1.x, p2.x),
		minY: Math.min(p1.y, p2.y),
		maxY: Math.max(p1.y, p2.y),
	};
};

// Does this edge pass through the INSIDE of the rectangle?
// Running along the border or touching a corner doesn't count.
const cutsThrough = (edge: Edge, rect: Rect): boolean => {
	// An edge is a rectangle too (zero-width), so turn it into one first:
	const e = toRect(edge[0], edge[1]);
	return (
		e.minX < rect.maxX &&
		e.maxX > rect.minX &&
		e.minY < rect.maxY &&
		e.maxY > rect.minY
	);
};

const part1 = (rawInput: string) => {
	const points = parseInput(rawInput);
	let largest = 0;
	for (let i = 0; i < points.length; i++) {
		for (let j = i + 1; j < points.length; j++) {
			const area = getArea(points[i], points[j]);
			largest = Math.max(largest, area);
		}
	}
	return largest.toString();
};

// Same pair loop as part 1, but a rectangle only counts if no edge of the
// outline cuts through its inside (edges along its border are fine).
// Limitation: a rectangle sitting entirely OUTSIDE the shape (e.g. across a
// notch) would also pass. This input doesn't have one; if a future answer is
// too high, also check that the rectangle's center is inside the shape.
const part2 = (rawInput: string) => {
	const points = parseInput(rawInput);
	const edges = getEdges(points);
	let largest = 0;

	for (let i = 0; i < points.length; i++) {
		for (let j = i + 1; j < points.length; j++) {
			const rect = toRect(points[i], points[j]);
			if (!edges.some((edge) => cutsThrough(edge, rect))) {
				const area = getArea(points[i], points[j]);
				largest = Math.max(largest, area);
			}
		}
	}
	return largest.toString();
};

run({
	part1: {
		tests: [
			{
				input: `
  7, 1
  11, 1
  11, 7
  9, 7
  9, 5
  2, 5
  2, 3
  7, 3
    `,
				expected: "50",
			},
		],
		solution: part1,
	},
	part2: {
		tests: [
			{
				input: `
  7, 1
  11, 1
  11, 7
  9, 7
  9, 5
  2, 5
  2, 3
  7, 3`,

				expected: "24",
			},
		],
		solution: part2,
	},
	trimTestInputs: true,
	onlyTests: TESTS_ONLY,
});
