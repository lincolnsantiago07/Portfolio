import { useCallback } from "react";
import { Container } from "react-bootstrap";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { PixelLogo } from "../PixelArt/PixelLogo";
import { Reveal } from "../Reveal/Reveal";
import { useSectionScroll } from "../../hooks/useSectionScroll";
import styles from "./Footer.module.css";

export const Footer = () => {
  const scrollTo = useSectionScroll();

  const handleTop = useCallback(
    (event) => {
      event.preventDefault();
      scrollTo("#home");
    },
    [scrollTo]
  );

  return (
    <footer className={styles.footer}>
      <Container>
        <Reveal className={styles.inner} y={12} amount={0.3}>
          <a href="#home" className={styles.brand} onClick={handleTop} aria-label="Lincoln Santiago — back to top">
            <PixelLogo className={styles.mark} size={24} />
            <span>Lincoln Santiago</span>
          </a>

          <div className={styles.right}>
            <p className={styles.copy}>
              © {new Date().getFullYear()} Lincoln Santiago. All rights reserved.
            </p>
            <div className={styles.social}>
              <a
                className={styles.socialLink}
                href="https://github.com/lincolnsantiago07"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <SiGithub aria-hidden="true" />
              </a>
              <a
                className={styles.socialLink}
                href="https://www.linkedin.com/in/linkfwee"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <SiLinkedin aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </footer>
  );
};
