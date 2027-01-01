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
import { Parallax } from "../Parallax/Parallax";
import { Reveal } from "../Reveal/Reveal";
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
        <Reveal className={styles.head} y={14}>
          <h2 id="toolbox-heading" className={styles.title}>
            Toolbox
          </h2>
          <p className={styles.description}>The tools behind the projects on this page.</p>
        </Reveal>

        <Parallax
          as="ul"
          className={styles.grid}
          aria-label="Technologies used in the projects"
          distance={14}
        >
          {STACK.map(({ label, Icon, pixel }, index) => (
            <Reveal
              as="li"
              key={label}
              className={styles.item}
              delay={index * 0.04}
              y={14}
            >
              <span className={styles.logoBox} aria-hidden="true">
                {Icon ? <Icon /> : <PixelIcon name={pixel} size={26} />}
              </span>
              <span className={styles.label}>{label}</span>
            </Reveal>
          ))}
        </Parallax>
      </Container>
    </section>
  );
};
