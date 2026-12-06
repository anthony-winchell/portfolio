// Each letter is a 5x7 bitmap: "#" is a filled pixel.
const glyphs = {
  A: [".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  N: ["#...#", "##..#", "##..#", "#.#.#", "#..##", "#..##", "#...#"],
  T: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."],
  H: ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  O: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  Y: ["#...#", "#...#", ".#.#.", "..#..", "..#..", "..#..", "..#.."],
  W: ["#...#", "#...#", "#...#", "#.#.#", "#.#.#", "##.##", "#...#"],
  I: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "#####"],
  C: [".####", "#....", "#....", "#....", "#....", "#....", ".####"],
  E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
  L: ["#....", "#....", "#....", "#....", "#....", "#....", "#####"],
};

const LETTER_WIDTH = 6; // five pixels plus a one-pixel gap
const LINE_HEIGHT = 9; // seven pixels plus a two-pixel gap
const lines = ["ANTHONY", "WINCHELL"];

function linePixels(line, lineIndex) {
  return [...line].flatMap((letter, letterIndex) =>
    glyphs[letter].flatMap((row, y) =>
      [...row].flatMap((cell, x) =>
        cell === "#"
          ? [
              {
                x: letterIndex * LETTER_WIDTH + x,
                y: lineIndex * LINE_HEIGHT + y,
              },
            ]
          : [],
      ),
    ),
  );
}

export const viewBox = "0 0 48 17";

// The same, with room on the right for a cursor after the last letter.
export const viewBoxWithCursor = "0 0 54 17";

// A block cursor one letter past the end of the last line, drawn from the same
// pixels as the letters.
const cursorX = lines.at(-1).length * LETTER_WIDTH;
const cursorY = (lines.length - 1) * LINE_HEIGHT;

export const cursorPath = Array.from({ length: 7 * 5 }, (_, index) => {
  const x = cursorX + (index % 5);
  const y = cursorY + Math.floor(index / 5);
  return `M${x} ${y}h.9v.9h-.9z`;
}).join("");

// One path per line, with a square per pixel, instead of hundreds of elements.
// Each line is its own path so the lines can be typed out one after the other.
export const linePaths = lines.map((line, lineIndex) =>
  linePixels(line, lineIndex)
    .map(({ x, y }) => `M${x} ${y}h.9v.9h-.9z`)
    .join(""),
);

// Every line in one path, for places that draw the name all at once.
export const path = linePaths.join("");
