import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import styles from "./Skills.module.css";

const SKILLS = [
  { label: "Web Development", percent: 85 },
  { label: "Software Developer", percent: 60 },
  { label: "Data Analyst", percent: 90 },
  { label: "Data Automation", percent: 85 },
  { label: "DevOps", percent: 50 },
  { label: "Cybersecurity", percent: 15 },
];

/**
 * Mobile-first:
 * - Celular/tablet: lista vertical (ou grade 2/3 colunas), scroll natural, curto.
 * - Desktop (>= 992px): seção "pinada" e os cards andam na horizontal.
 *   A altura da seção é 180vh (1 tela + ~0,8 tela de rolagem), não mais 300vh,
 *   e a distância horizontal é medida no DOM para o último card parar exatamente
 *   na borda da coluna (nada fica cortado nem sobra rolagem vazia).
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
      // largura útil da coluna (sem o padding do gutter do Bootstrap),
      // para o último card terminar alinhado à borda do conteúdo — igual aos cards de Projetos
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
      className={`${styles.scrollSection} ${pinned ? styles.pinned : ""}`}
      aria-labelledby="skills-heading"
    >
      <div ref={stickyRef} className={styles.stickyContainer}>
        <div className="container h-100">
          <div className="row h-100 align-items-center">

            <div className={`col-12 col-lg-4 ${styles.leftCol}`}>
              <div className={styles.leftContent}>
                <h2 id="skills-heading" className={styles.title}>
                  My <span className={styles.serifItalic}>Expertise</span>
                </h2>
                <p className={styles.description}>
                  I am constantly improving my programming skills. Over the years, I have built a
                  diverse skill set spanning frontend, backend, data automation, and more. Here is a
                  snapshot of my current proficiencies.
                </p>

                {pinned && (
                  <div className={styles.scrollIndicator} aria-hidden="true">
                    <div className={styles.scrollMouse}></div>
                    <span>Scroll to explore</span>
                  </div>
                )}
              </div>
            </div>

            <div ref={viewportRef} className={`col-12 col-lg-8 ${styles.trackViewport}`}>
              <motion.div ref={trackRef} className={styles.skillsTrack} style={{ x }}>
                {SKILLS.map((skill) => (
                  <div key={skill.label} className={styles.skillCard}>
                    <div className={styles.skillHeader}>
                      <h3 className={styles.skillName}>{skill.label}</h3>
                      <span className={styles.skillPercent}>{skill.percent}%</span>
                    </div>

                    <div
                      className={styles.skillBarBg}
                      role="progressbar"
                      aria-label={`${skill.label} proficiency`}
                      aria-valuenow={skill.percent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <motion.div
                        className={styles.skillBarFill}
                        style={{ width: `${skill.percent}%` }}
                        initial={prefersReduced ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
