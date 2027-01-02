import { useEffect, useRef, useState } from "react";
import { Container } from "react-bootstrap";
import { animate, motion, useInView } from "framer-motion";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useReducedMotionPref } from "../../hooks/useMotionPreference";
import { PixelBackdrop } from "../Decor/PixelBackdrop";
import { PixelIcon } from "../PixelIcon/PixelIcon";
import { Reveal } from "../Reveal/Reveal";
import styles from "./Skills.module.css";

const SKILLS = [
  {
    label: "Web Development",
    percent: 85,
    icon: "monitor",
    blurb: "Interfaces, responsive layout, Vite",
    tags: ["React", "Vite", "Responsive UI"],
  },
  {
    label: "Software Developer",
    percent: 60,
    icon: "terminal",
    blurb: "Java, Spring Boot, REST APIs",
    tags: ["Java", "Spring Boot", "REST APIs"],
  },
  {
    label: "Data Analyst",
    percent: 90,
    icon: "chart",
    blurb: "SQL, scraping, data cleanup",
    tags: ["SQL", "Scraping", "Data cleanup"],
  },
  {
    label: "Data Automation",
    percent: 85,
    icon: "gear",
    blurb: "Scrapers, scripts, scheduled jobs",
    tags: ["Scrapers", "Scripts", "Scheduling"],
  },
  {
    label: "DevOps",
    percent: 50,
    icon: "database",
    blurb: "Versioning, CI basics, deploys",
    tags: ["Git", "CI basics", "Deploys"],
  },
  {
    label: "Cybersecurity",
    percent: 15,
    icon: "lock",
    blurb: "Foundations, auth, good practices",
    tags: ["Auth", "Good practices"],
  },
];

const BLOCK_COUNT = 10;
const EASE = [0.16, 1, 0.3, 1];
const pad = (n) => String(n).padStart(2, "0");

/** Número que sobe de 0 até o valor (quantizado em inteiros) ao entrar em cena.
 *  Em reduced motion mostra o valor final na hora. */
const useCountUp = (target, play, reduced, duration = 0.8) => {
  const [value, setValue] = useState(() => (reduced ? target : 0));

  useEffect(() => {
    if (reduced) {
      setValue(target);
      return undefined;
    }
    if (!play) return undefined;

    const controls = animate(0, target, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [target, play, reduced, duration]);

  return reduced ? target : value;
};

/** Medidor em blocos de pixel: 10 células que revelam a fração exata do percentual.
 *  `staticFill` desenha direto (sem animação); `play` dispara o preenchimento em sequência. */
const SkillBlocks = ({ label, percent, reduced, play = true, staticFill = false, large = false }) => (
  <span
    className={`${styles.blocks} ${large ? styles.blocksLarge : ""}`}
    role="progressbar"
    aria-label={`${label} proficiency`}
    aria-valuenow={percent}
    aria-valuemin={0}
    aria-valuemax={100}
  >
    {Array.from({ length: BLOCK_COUNT }, (_, i) => {
      const fill = Math.max(0, Math.min(10, percent - i * 10)) / 10;
      return (
        <span key={i} className={styles.block}>
          {reduced || staticFill ? (
            <span className={styles.blockFill} style={{ transform: `scaleX(${fill})` }} />
          ) : (
            <motion.span
              className={styles.blockFill}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: play ? fill : 0 }}
              transition={{
                duration: 0.22,
                delay: play ? i * 0.045 : 0,
                ease: "easeOut",
              }}
            />
          )}
        </span>
      );
    })}
  </span>
);

const Tags = ({ skill }) => (
  <ul className={styles.tags} aria-label={`${skill.label} focus areas`}>
    {skill.tags.map((tag) => (
      <li key={tag} className={styles.tag}>
        {tag}
      </li>
    ))}
  </ul>
);

/** Conteúdo do painel de detalhe (remontado a cada troca de skill para
 *  o número e as barras animarem de novo). */
const PanelBody = ({ skill, index, total, reduced }) => {
  const shown = useCountUp(skill.percent, true, reduced, 0.7);

  return (
    <>
      <div className={styles.panelTop}>
        <span className={styles.panelIcon} aria-hidden="true">
          <PixelIcon name={skill.icon} size={32} />
        </span>
        <span className={styles.panelId}>
          <span className={styles.panelIndex}>
            Skill {pad(index + 1)} / {pad(total)}
          </span>
          <span className={styles.panelTagline}>Self-assessed proficiency</span>
        </span>
        <span
          className={styles.panelPercent}
          role="img"
          aria-label={`${skill.percent} percent`}
        >
          <span aria-hidden="true">{shown}%</span>
        </span>
      </div>

      <h3 className={styles.panelName}>{skill.label}</h3>
      <p className={styles.panelBlurb}>{skill.blurb}</p>

      <Tags skill={skill} />

      <div className={styles.meter}>
        <div className={styles.meterHead}>
          <span className={styles.meterLabel}>Proficiency</span>
          <span className={styles.meterValue}>{skill.percent} / 100</span>
        </div>
        <SkillBlocks
          label={skill.label}
          percent={skill.percent}
          reduced={reduced}
          large
          play
        />
      </div>
    </>
  );
};

/** Desktop (>= 992px): grade de tiles (abas) + painel de detalhe.
 *  Sem carrossel: tudo visível de uma vez, com seleção por clique ou teclado. */
const SkillBoard = ({ reduced }) => {
  const [selected, setSelected] = useState(0);
  const tabRefs = useRef([]);

  const selectAndFocus = (index) => {
    setSelected(index);
    tabRefs.current[index]?.focus();
  };

  const onTabKeyDown = (event, index) => {
    let next = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % SKILLS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index - 1 + SKILLS.length) % SKILLS.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = SKILLS.length - 1;
    }
    if (next === null) return;
    event.preventDefault();
    selectAndFocus(next);
  };

  const activeIndex = Math.min(SKILLS.length - 1, Math.max(0, selected));
  const active = SKILLS[activeIndex];

  return (
    <div className={styles.board}>
      <div className={styles.left}>
        <div className={styles.tabs} role="tablist" aria-label="Skills">
          {SKILLS.map((skill, index) => {
            const isSelected = activeIndex === index;
            return (
              <button
                key={skill.label}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`skill-tab-${index}`}
                aria-selected={isSelected}
                aria-controls="skill-panel"
                tabIndex={isSelected ? 0 : -1}
                className={`${styles.tile} ${isSelected ? styles.tileSelected : styles.tileIdle}`}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
              >
                <span className={styles.tileTop}>
                  <span className={styles.tileIcon} aria-hidden="true">
                    <PixelIcon name={skill.icon} size={20} />
                  </span>
                  <span className={styles.tileIndex}>{pad(index + 1)}</span>
                  <span className={styles.tilePercent}>{skill.percent}%</span>
                </span>
                <span className={styles.tileName}>{skill.label}</span>
                <SkillBlocks
                  label={skill.label}
                  percent={skill.percent}
                  reduced={reduced}
                  staticFill
                />
              </button>
            );
          })}
        </div>

        <p className={styles.hint}>
          <span className={styles.hintIcon} aria-hidden="true">
            <PixelIcon name="arrowRight" size={12} />
          </span>
          Pick a tile to inspect the details
        </p>
      </div>

      <div
        className={styles.panel}
        id="skill-panel"
        role="tabpanel"
        aria-labelledby={`skill-tab-${activeIndex}`}
      >
        <motion.div
          key={active.label}
          className={styles.panelBody}
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduced ? { duration: 0 } : { duration: 0.26, ease: EASE }}
        >
          <PanelBody
            skill={active}
            index={activeIndex}
            total={SKILLS.length}
            reduced={reduced}
          />
        </motion.div>
      </div>
    </div>
  );
};

/** Celular/tablet (< 992px): cartões completos em grade, com contagem e
 *  barras animando quando entram na tela. */
const SkillCard = ({ skill, index, total, reduced }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const shown = useCountUp(skill.percent, inView, reduced, 0.9);

  const body = (
    <>
      <div className={styles.cardTop}>
        <span className={styles.iconTile} aria-hidden="true">
          <PixelIcon name={skill.icon} size={22} />
        </span>
        <span className={styles.cardMeta}>
          <span className={styles.percent} role="img" aria-label={`${skill.percent} percent`}>
            <span aria-hidden="true">{shown}%</span>
          </span>
          <span className={styles.cardIndex}>
            {pad(index + 1)} / {pad(total)}
          </span>
        </span>
      </div>

      <h3 className={styles.name}>{skill.label}</h3>
      <p className={styles.blurb}>{skill.blurb}</p>
      <Tags skill={skill} />
      <SkillBlocks
        label={skill.label}
        percent={skill.percent}
        reduced={reduced}
        play={inView}
      />
    </>
  );

  if (reduced) {
    return (
      <li ref={ref} className={styles.card}>
        {body}
      </li>
    );
  }

  return (
    <motion.li
      ref={ref}
      className={styles.card}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18, margin: "0px 0px -6% 0px" }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.06, 0.3),
        ease: EASE,
      }}
    >
      {body}
    </motion.li>
  );
};

/**
 * Mobile-first:
 * - Celular/tablet: grade de cartões completa (1 coluna; 2 a partir de 576px).
 * - Desktop (>= 992px): painel de habilidades — 6 tiles sempre visíveis à
 *   esquerda e um painel de detalhe à direita que troca ao clicar/focar.
 *   Sem rolagem horizontal e sem seção pinada.
 */
export const Skills = () => {
  const isDesktop = useMediaQuery("(min-width: 992px)");
  const reduced = useReducedMotionPref();

  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-heading">
      <PixelBackdrop variant="stars" distance={38} />
      <Container>
        <Reveal className={styles.head} y={22}>
          <h2 id="skills-heading" className={styles.title}>
            Skills
          </h2>
          <p className={styles.description}>
            A snapshot of my current proficiencies — frontend, backend, data automation and
            more. I keep improving them project by project.
          </p>
        </Reveal>

        {isDesktop ? (
          <Reveal y={26} delay={0.06}>
            <SkillBoard reduced={reduced} />
          </Reveal>
        ) : (
          <ul
            key={reduced ? "static" : "animated"}
            className={styles.grid}
            aria-label="Skills"
          >
            {SKILLS.map((skill, index) => (
              <SkillCard
                key={skill.label}
                skill={skill}
                index={index}
                total={SKILLS.length}
                reduced={reduced}
              />
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
};
