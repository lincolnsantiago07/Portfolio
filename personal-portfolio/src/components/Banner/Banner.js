import { useEffect, useState, useMemo } from "react";
import { Container } from "react-bootstrap";
import { ArrowRight } from "react-bootstrap-icons";
import { HashLink } from "react-router-hash-link";
import { motion, useScroll, useTransform } from "framer-motion";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import styles from "./Banner.module.css";

export const Banner = () => {
  const [init, setInit] = useState(false);
  const NAV_OFFSET = 80;

  // Parallax Effect Hooks
  const { scrollY } = useScroll();
  const yHero = useTransform(scrollY, [0, 800], [0, 250]);
  const opacityHero = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesOptions = useMemo(
    () => ({
      background: {
        color: {
          value: "transparent",
        },
      },
      fpsLimit: 120,
      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: "repulse",
          },
        },
        modes: {
          repulse: {
            distance: 140,
            duration: 0.4,
          },
        },
      },
      particles: {
        color: {
          value: ["#ff3caa", "#7b2fff", "#ffffff"],
        },
        shadow: {
          enable: true,
          color: "#ff3caa",
          blur: 15,
        },
        links: {
          color: "#ffffff",
          distance: 150,
          enable: true,
          opacity: 0.1,
          width: 1,
        },
        move: {
          enable: true,
          speed: 1.2,
          outModes: {
            default: "bounce",
          },
        },
        number: {
          density: {
            enable: true,
            area: 800,
          },
          value: 70,
        },
        opacity: {
          value: 0.5,
        },
        shape: {
          type: "circle",
        },
        size: {
          value: { min: 1, max: 3.5 },
        },
      },
      detectRetina: true,
    }),
    []
  );

  // Staggered reveal animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className={styles.banner} id="home">
      {/* Dynamic Particle Background */}
      {init && (
        <Particles
          id="tsparticles"
          options={particlesOptions}
          className={styles.particlesContainer}
        />
      )}

      <Container>
        <motion.div
          className={styles.heroContent}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ y: yHero, opacity: opacityHero }}
        >
          <motion.div variants={itemVariants} className={styles.statusPill}>
            <span className={styles.pulseDot}></span>
            Available Now
          </motion.div>

          <motion.h1 variants={itemVariants} className={styles.title}>
            Hi, I'm Lincoln. <br />
            I build <span className={styles.serifItalic}>premium</span> digital experiences <br />
            that inspire and connect.
          </motion.h1>

          <motion.p variants={itemVariants} className={styles.description}>
            Java & Web Developer focused on creating elegant, scalable, and highly interactive applications.
          </motion.p>

          <motion.div variants={itemVariants} className={styles.ctaGroup}>
            <HashLink
              smooth
              to="#connect"
              className={styles.primaryCta}
              scroll={(el) => {
                const y = el.getBoundingClientRect().top + window.pageYOffset - NAV_OFFSET;
                window.scrollTo({ top: y, behavior: "smooth" });
              }}
            >
              Let’s Talk
            </HashLink>

            <HashLink
              smooth
              to="#projects"
              className={styles.secondaryCta}
              scroll={(el) => {
                const y = el.getBoundingClientRect().top + window.pageYOffset - NAV_OFFSET;
                window.scrollTo({ top: y, behavior: "smooth" });
              }}
            >
              View Projects <ArrowRight className={styles.ctaIcon} size={20} />
            </HashLink>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};
