/**
 * Marca em pixel art do portfólio: um pequeno farol (16x16).
 * Um só tom via currentColor; decorativo (aria-hidden) porque o texto ao lado
 * já nomeia o link.
 */
const ROWS = [
  ".......11.......",
  "......1111......",
  ".....111111.....",
  "....11111111....",
  ".....111111.....",
  "......1111......",
  "......1111......",
  ".....111111.....",
  ".....1....1.....",
  ".....111111.....",
  "....11111111....",
  "....11....11....",
  "....11111111....",
  "...1111111111...",
  "...11......11...",
  "..111111111111..",
];

let d = "";
ROWS.forEach((row, y) => {
  let x = 0;
  while (x < row.length) {
    if (row[x] === "1") {
      let x2 = x + 1;
      while (x2 < row.length && row[x2] === "1") x2++;
      d += `M${x} ${y}h${x2 - x}v1h-${x2 - x}z`;
      x = x2;
    } else {
      x++;
    }
  }
});

export const PixelLogo = ({ size = 24, className = "", style }) => (
  <svg
    className={className}
    style={style}
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="currentColor"
    shapeRendering="crispEdges"
    aria-hidden="true"
    focusable="false"
  >
    <path d={d} />
  </svg>
);
