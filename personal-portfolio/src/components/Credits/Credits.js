import { Container } from "react-bootstrap";
import { Parallax } from "../Parallax/Parallax";
import { Reveal } from "../Reveal/Reveal";
import styles from "./Credits.module.css";

export const Credits = () => {
  return (
    <section className={styles.section} id="credits" aria-labelledby="credits-heading">
      <Container>
        <Reveal as="h2" id="credits-heading" className={styles.title} y={22}>
          Credits
        </Reveal>

        <div className={styles.grid}>
          <Parallax distance={10}>
            <Reveal className={styles.item} y={24}>
              <h3 className={styles.subtitle}>Type</h3>
              <p>Jersey 20 and Figtree, both under the SIL Open Font License 1.1.</p>
            </Reveal>
          </Parallax>

          <Parallax distance={20}>
            <Reveal className={styles.item} delay={0.08} y={24}>
              <h3 className={styles.subtitle}>Icons</h3>
              <p>
                The pixel interface icons were drawn for this site. Brand marks come from Simple
                Icons (CC0 1.0) through react-icons. Product names and logos are trademarks of
                their owners.
              </p>
            </Reveal>
          </Parallax>

          <Parallax distance={30}>
            <Reveal className={styles.item} delay={0.16} y={24}>
              <h3 className={styles.subtitle}>Build</h3>
              <p>
                React, Framer Motion and Lenis. The source is on{" "}
                <a
                  href="https://github.com/lincolnsantiago07/Portfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                .
              </p>
            </Reveal>
          </Parallax>
        </div>
      </Container>
    </section>
  );
};
