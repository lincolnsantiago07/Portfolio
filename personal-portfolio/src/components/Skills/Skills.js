import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { PixelIcon } from "../PixelIcon/PixelIcon";
import { Reveal } from "../Reveal/Reveal";
import styles from "./Skills.module.css";

const SKILLS = [
  { label: "Web Development", percent: 85, icon: "monitor" },
  { label: "Software Developer", percent: 60, icon: "terminal" },
  { label: "Data Analyst", percent: 90, icon: "chart" },
  { label: "Data Automation", percent: 85, icon: "gear" },
  { label: "DevOps", percent: 50, icon: "database" },
  { label: "Cybersecurity", percent: 15, icon: "lock" },
];

/**
 * Mobile-first:
 * - Celular/tablet: grade vertical curta, scroll natural.
 * - Desktop (>= 992px): seção "pinada" e os cards andam na horizontal.
 *   A altura da seção é 180vh (1 tela + ~0,8 tela de rolagem) e a distância
 *   horizontal é medida no DOM para o último card parar exatamente na borda
 *   da coluna (nada fica cortado nem sobra rolagem vazia).
 */
export const Skills = () => {
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const trackRef = useRef(null);
  const viewportRef = useRef(null);

  const isDesktop = useMediaQuery("(min-width: 992px)");
  const prefersReduced = useReducedMotion();
  const pinned = isDesktop && !prefersReduced;

  const [distance, setDistance] = useState(0);

  useEffect(() => {
    if (!pinned) {
      setDistance(0);
      return undefined;
    }

    const measure = () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      // largura útil da coluna (sem o padding do viewport), para o último card
      // terminar alinhado à borda do conteúdo
      const cs = getComputedStyle(viewport);
      const innerWidth =
        viewport.clientWidth -
        (parseFloat(cs.paddingLeft) || 0) -
        (parseFloat(cs.paddingRight) || 0);
      setDistance(Math.max(0, track.scrollWidth - innerWidth));
    };

    measure();

    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    if (viewportRef.current) observer.observe(viewportRef.current);
    window.addEventListener("resize", measure);

    // fontes carregam depois e mudam a largura dos cards
    const settle = window.setTimeout(measure, 600);

    return () => {
      window.clearTimeout(settle);
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, [pinned]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, pinned ? -distance : 0]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className={`${styles.section} ${pinned ? styles.pinned : ""}`}
      aria-labelledby="skills-heading"
    >
      <div ref={stickyRef} className={styles.sticky}>
        <div className={`container ${styles.inner}`}>
          <Reveal className={styles.intro} y={14}>
            <h2 id="skills-heading" className={styles.title}>
              Skills
            </h2>
            <p className={styles.description}>
              A snapshot of my current proficiencies — frontend, backend, data automation and
              more. I keep improving them project by project.
            </p>

            {pinned && (
              <p className={styles.scrollHint} aria-hidden="true">
                Scroll to see all
                <PixelIcon name="arrowRight" size={15} />
              </p>
            )}
          </Reveal>

          <div ref={viewportRef} className={styles.viewport}>
            <motion.ul ref={trackRef} className={styles.track} style={{ x }}>
              {SKILLS.map((skill) => (
                <li key={skill.label} className={styles.card}>
                  <div className={styles.cardTop}>
                    <span className={styles.iconTile}>
                      <PixelIcon name={skill.icon} size={20} />
                    </span>
                    <span className={styles.percent}>{skill.percent}%</span>
                  </div>

                  <h3 className={styles.name}>{skill.label}</h3>

                  <div
                    className={styles.bar}
                    role="progressbar"
                    aria-label={`${skill.label} proficiency`}
                    aria-valuenow={skill.percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <motion.div
                      className={styles.fill}
                      style={{ width: `${skill.percent}%` }}
                      initial={prefersReduced ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
};
