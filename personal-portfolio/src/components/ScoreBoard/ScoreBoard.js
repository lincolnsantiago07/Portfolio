import { Container } from "react-bootstrap";
import { PixelBackdrop } from "../Decor/PixelBackdrop";
import { Parallax } from "../Parallax/Parallax";
import { Reveal } from "../Reveal/Reveal";
import styles from "./ScoreBoard.module.css";

const STATS = [
  { value: "05", label: "Projects on GitHub" },
  { value: "03", label: "CRUD APIs with Spring Boot" },
  { value: "02", label: "Fullstack apps" },
  { value: "06", label: "Skill areas tracked" },
];

export const ScoreBoard = () => {
  return (
    <section className={styles.section} id="numbers" aria-labelledby="numbers-heading">
      <PixelBackdrop variant="tide" distance={30} />
      <Container>
        <Reveal className={styles.head} y={20}>
          <h2 id="numbers-heading" className={styles.title}>
            By the numbers
          </h2>
          <p className={styles.note}>A quick count of what&apos;s on this page.</p>
        </Reveal>

        <Parallax as="ul" className={styles.grid} aria-label="Portfolio at a glance" distance={30}>
          {STATS.map((stat, index) => (
            <Reveal
              as="li"
              key={stat.label}
              className={styles.stat}
              delay={0.08 * index}
              y={26}
            >
              <span className={styles.value}>{stat.value}</span>
              <span className={styles.label}>{stat.label}</span>
            </Reveal>
          ))}
        </Parallax>
      </Container>
    </section>
  );
};
