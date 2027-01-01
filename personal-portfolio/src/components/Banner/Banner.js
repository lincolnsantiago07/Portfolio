import { useCallback, useEffect, useRef } from "react";
import { Container } from "react-bootstrap";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useMediaQuery } from "../../hooks/useMediaQuery";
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
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 992px)");
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const interactive = isDesktop && finePointer && !prefersReduced;

  const scrollTo = useSectionScroll();

  // Paralaxe de ponteiro: a cena segue o mouse alguns pixels (só desktop, com mouse).
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 60, damping: 18, mass: 0.7 });
  const springY = useSpring(pointerY, { stiffness: 60, damping: 18, mass: 0.7 });

  useEffect(() => {
    if (!interactive) {
      pointerX.set(0);
      pointerY.set(0);
      return undefined;
    }
    const el = heroRef.current;
    if (!el) return undefined;

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      pointerX.set(nx * -16);
      pointerY.set(ny * -10);
    };
    const onLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [interactive, pointerX, pointerY]);

  // Paralaxe de rolagem: a cena desce mais devagar que o texto ao sair da tela.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const sceneScrollY = useTransform(scrollYProgress, [0, 1], [0, 76]);

  const handleAnchor = useCallback(
    (event, hash) => {
      event.preventDefault();
      scrollTo(hash);
    },
    [scrollTo]
  );

  return (
    <section ref={heroRef} className={styles.hero} id="home" aria-labelledby="hero-title">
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

      <motion.div
        className={styles.scene}
        style={isDesktop && !prefersReduced ? { y: sceneScrollY } : undefined}
      >
        <motion.div className={styles.sceneArt} style={{ x: springX, y: springY }}>
          <PixelSea />
        </motion.div>
        <span className={styles.shootingStar} aria-hidden="true" />
      </motion.div>
    </section>
  );
};
