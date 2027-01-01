import { Container } from "react-bootstrap";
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
      <Container>
        <div className={styles.head}>
          <h2 id="numbers-heading" className={styles.title}>
            By the numbers
          </h2>
          <p className={styles.note}>A quick count of what&apos;s on this page.</p>
        </div>

        <ul className={styles.grid} aria-label="Portfolio at a glance">
          {STATS.map((stat) => (
            <li key={stat.label} className={styles.stat}>
              <span className={styles.value}>{stat.value}</span>
              <span className={styles.label}>{stat.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};
