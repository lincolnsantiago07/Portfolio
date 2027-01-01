import { Container } from "react-bootstrap";
import styles from "./Credits.module.css";

export const Credits = () => {
  return (
    <section className={styles.section} id="credits" aria-labelledby="credits-heading">
      <Container>
        <h2 id="credits-heading" className={styles.title}>
          Credits
        </h2>

        <div className={styles.grid}>
          <div className={styles.item}>
            <h3 className={styles.subtitle}>Type</h3>
            <p>
              Pixelify Sans and Figtree, both under the SIL Open Font License 1.1.
            </p>
          </div>

          <div className={styles.item}>
            <h3 className={styles.subtitle}>Icons</h3>
            <p>
              The pixel interface icons were drawn for this site. Brand marks come from Simple
              Icons (CC0 1.0) through react-icons. Product names and logos are trademarks of their
              owners.
            </p>
          </div>

          <div className={styles.item}>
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
          </div>
        </div>
      </Container>
    </section>
  );
};
