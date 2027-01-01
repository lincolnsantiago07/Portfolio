import { Container } from "react-bootstrap";
import {
  SiOpenjdk,
  SiSpringboot,
  SiPostgresql,
  SiReact,
  SiVite,
  SiGit,
  SiGithub,
} from "react-icons/si";
import { PixelIcon } from "../PixelIcon/PixelIcon";
import styles from "./Toolbox.module.css";

const STACK = [
  { label: "Java", Icon: SiOpenjdk },
  { label: "Spring Boot", Icon: SiSpringboot },
  { label: "PostgreSQL", Icon: SiPostgresql },
  { label: "React", Icon: SiReact },
  { label: "Vite", Icon: SiVite },
  { label: "Git", Icon: SiGit },
  { label: "GitHub", Icon: SiGithub },
  { label: "REST APIs", pixel: "plug" },
];

export const Toolbox = () => {
  return (
    <section className={styles.section} id="toolbox" aria-labelledby="toolbox-heading">
      <Container>
        <div className={styles.head}>
          <h2 id="toolbox-heading" className={styles.title}>
            Toolbox
          </h2>
          <p className={styles.description}>The tools behind the projects on this page.</p>
        </div>

        <ul className={styles.grid} aria-label="Technologies used in the projects">
          {STACK.map(({ label, Icon, pixel }) => (
            <li key={label} className={styles.item}>
              <span className={styles.logoBox} aria-hidden="true">
                {Icon ? <Icon /> : <PixelIcon name={pixel} size={26} />}
              </span>
              <span className={styles.label}>{label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};
