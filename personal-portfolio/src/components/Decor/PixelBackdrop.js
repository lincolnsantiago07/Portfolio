import { useId } from "react";
import { Parallax } from "../Parallax/Parallax";
import styles from "./PixelBackdrop.module.css";

/* Padrões em grade de pixels (2px) repetidos em mosaico e deslocados em
   paralaxe vertical — dão profundidade ao fundo sem competir com o conteúdo. */
const plus = (cx, cy, len = 8, t = 2) => (
  <g key={`plus-${cx}-${cy}`}>
    <rect x={cx - len / 2} y={cy - t / 2} width={len} height={t} />
    <rect x={cx - t / 2} y={cy - len / 2} width={t} height={len} />
  </g>
);
const dot = (x, y, s = 2) => <rect key={`dot-${x}-${y}`} x={x} y={y} width={s} height={s} />;
const dash = (x, y, w = 8, h = 2) => <rect key={`dash-${x}-${y}`} x={x} y={y} width={w} height={h} />;

const PATTERNS = {
  // céu estrelado (seções escuras)
  stars: {
    w: 160,
    h: 140,
    shapes: [
      plus(28, 26),
      dot(66, 18),
      dot(120, 34),
      dot(58, 66),
      dot(16, 78),
      dot(136, 62),
      plus(96, 92),
      dot(78, 126),
      dot(152, 24),
      dot(112, 130),
      plus(142, 112, 6, 2),
      dot(34, 106),
    ],
  },
  // mapa / marcações impressas (seções de papel)
  map: {
    w: 200,
    h: 160,
    shapes: [
      plus(34, 32),
      dot(88, 20),
      dot(156, 40),
      dot(60, 82),
      plus(128, 86),
      dot(180, 114),
      dot(26, 126),
      dot(160, 146),
      dot(108, 62),
      dot(22, 70),
      plus(88, 144, 6, 2),
    ],
  },
  // marolas / espuma (faixa do mar)
  tide: {
    w: 140,
    h: 48,
    shapes: [
      dash(10, 12, 10),
      dash(56, 22, 8),
      dash(104, 10, 12),
      dash(28, 36, 8),
      dash(82, 38, 10),
      dash(122, 28, 8),
      dot(40, 8),
      dot(92, 16),
      dot(132, 42),
      dot(12, 40),
    ],
  },
};

export const PixelBackdrop = ({ variant = "stars", distance = 40, className = "" }) => {
  const rawId = useId();
  const id = `pb-${variant}-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const pattern = PATTERNS[variant];
  if (!pattern) return null;

  return (
    <Parallax
      className={`${styles.backdrop} ${styles[variant]} ${className}`.trim()}
      distance={distance}
      aria-hidden="true"
    >
      <svg className={styles.svg} aria-hidden="true" focusable="false">
        <defs>
          <pattern id={id} width={pattern.w} height={pattern.h} patternUnits="userSpaceOnUse">
            {pattern.shapes}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </Parallax>
  );
};
