import { useCallback, useEffect, useMemo, useState } from "react";
import { Container } from "react-bootstrap";
import { ArrowRight } from "react-bootstrap-icons";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { useSectionScroll } from "../../hooks/useSectionScroll";
import styles from "./Banner.module.css";

const isCompactViewport = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(max-width: 767px)").matches;

const hasFinePointer = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export const Banner = () => {
  const [init, setInit] = useState(false);
  const prefersReduced = useReducedMotion();
  const scrollTo = useSectionScroll();

  // Parallax suave: menos deslocamento e some mais cedo, para não "empurrar" o conteúdo
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 640], [0, 120]);
  const opacityHero = useTransform(scrollY, [0, 460], [1, 0]);

  useEffect(() => {
    if (prefersReduced) return undefined;

    let cancelled = false;
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      if (!cancelled) setInit(true);
    });

    return () => {
      cancelled = true;
    };
  }, [prefersReduced]);

  const particlesOptions = useMemo(() => {
    const compact = isCompactViewport();
    const finePointer = hasFinePointer();

    return {
      // canvas preso ao herói (não fixed na tela inteira): pausa sozinho ao rolar
      // para fora da primeira tela e para de redesenhar o resto da página
      fullScreen: { enable: false },
      background: { color: { value: "transparent" } },
      fpsLimit: 60,
      detectRetina: true,
      interactivity: {
        events: {
          onHover: { enable: finePointer && !compact, mode: "repulse" },
        },
        modes: {
          repulse: { distance: 120, duration: 0.4 },
        },
      },
      particles: {
        color: { value: ["#ff3caa", "#7b2fff", "#ffffff"] },
        shadow: {
          enable: !compact, // blur por partícula é caro em celular
          color: "#ff3caa",
          blur: 12,
        },
        links: {
          color: "#ffffff",
          distance: 140,
          enable: true,
          opacity: 0.1,
          width: 1,
        },
        move: {
          enable: true,
          speed: compact ? 0.7 : 1,
          outModes: { default: "bounce" },
        },
        number: {
          density: { enable: true, area: 900 },
          value: compact ? 24 : 55,
        },
        opacity: { value: 0.5 },
        shape: { type: "circle" },
        size: { value: { min: 1, max: 3 } },
      },
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.15,
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 18, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const handleAnchor = useCallback(
    (event, hash) => {
      event.preventDefault();
      scrollTo(hash);
    },
    [scrollTo]
  );

  return (
    <section className={styles.banner} id="home" aria-label="Introduction">
      {init && !prefersReduced && (
        <div className={styles.particlesContainer} aria-hidden="true">
          <Particles
            id="tsparticles"
            options={particlesOptions}
            className={styles.particlesHost}
          />
        </div>
      )}

      <Container>
        <motion.div
          className={styles.heroContent}
          variants={containerVariants}
          initial={prefersReduced ? false : "hidden"}
          animate="visible"
          style={prefersReduced ? undefined : { y: yHero, opacity: opacityHero }}
        >
          <motion.div variants={itemVariants} className={styles.statusPill}>
            <span className={styles.pulseDot} aria-hidden="true"></span>
            Available Now
          </motion.div>

          <motion.h1 variants={itemVariants} className={styles.title}>
            Hi, I&apos;m Lincoln. <br className={styles.breakDesktop} />
            I build <span className={styles.serifItalic}>premium</span> digital experiences{" "}
            <br className={styles.breakDesktop} />
            that inspire and connect.
          </motion.h1>

          <motion.p variants={itemVariants} className={styles.description}>
            Java &amp; Web Developer focused on creating elegant, scalable, and highly interactive applications.
          </motion.p>

          <motion.div variants={itemVariants} className={styles.ctaGroup}>
            <a
              href="#connect"
              className={styles.primaryCta}
              onClick={(event) => handleAnchor(event, "#connect")}
            >
              Let’s Talk
            </a>

            <a
              href="#projects"
              className={styles.secondaryCta}
              onClick={(event) => handleAnchor(event, "#projects")}
            >
              View Projects
              <ArrowRight className={styles.ctaIcon} size={18} aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};
