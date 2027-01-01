import { useCallback } from "react";
import { Container } from "react-bootstrap";
import { motion, useReducedMotion } from "framer-motion";
import { PixelIcon } from "../PixelIcon/PixelIcon";
import { PixelSea } from "../PixelArt/PixelSea";
import { useSectionScroll } from "../../hooks/useSectionScroll";
import styles from "./Banner.module.css";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};

export const Banner = () => {
  const prefersReduced = useReducedMotion();
  const scrollTo = useSectionScroll();

  const handleAnchor = useCallback(
    (event, hash) => {
      event.preventDefault();
      scrollTo(hash);
    },
    [scrollTo]
  );

  return (
    <section className={styles.hero} id="home" aria-labelledby="hero-title">
      <Container className={styles.inner}>
        <motion.div
          className={styles.copy}
          variants={container}
          initial={prefersReduced ? false : "hidden"}
          animate="visible"
        >
          <motion.p variants={item} className={styles.status}>
            <span className={styles.statusDot} aria-hidden="true" />
            Open to work
          </motion.p>

          <motion.h1 variants={item} id="hero-title" className={styles.title}>
            Hi, I&apos;m <span className={styles.accent}>Lincoln.</span>
            <br />
            I build for the web.
          </motion.h1>

          <motion.p variants={item} className={styles.lead}>
            Fullstack developer working with Java, Spring Boot, PostgreSQL and React — from REST
            APIs and data scraping to the interface on top.
          </motion.p>

          <motion.div variants={item} className={styles.ctas}>
            <a
              href="#projects"
              className={styles.primaryCta}
              onClick={(event) => handleAnchor(event, "#projects")}
            >
              See projects
              <PixelIcon name="arrowRight" size={18} />
            </a>

            <a
              href="#connect"
              className={styles.secondaryCta}
              onClick={(event) => handleAnchor(event, "#connect")}
            >
              Let&apos;s talk
            </a>
          </motion.div>
        </motion.div>
      </Container>

      <div className={styles.scene}>
        <PixelSea />
      </div>
    </section>
  );
};
