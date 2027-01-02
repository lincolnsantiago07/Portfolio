import { useRef } from "react";
import { Container } from "react-bootstrap";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { SiLinkedin } from "react-icons/si";
import { PixelIcon } from "../PixelIcon/PixelIcon";
import { PixelBackdrop } from "../Decor/PixelBackdrop";
import { Reveal } from "../Reveal/Reveal";
import { useReducedMotionPref } from "../../hooks/useMotionPreference";
import styles from "./Experience.module.css";

// Cargos do mais recente para o mais antigo (perfil no LinkedIn).
const ROLES = [
  {
    role: "Software Engineer",
    company: "LEVTY",
    period: "Dec 2025 – Present",
    current: true,
    summary:
      "Software engineer on enterprise applications, with a background in support and systems analysis.",
    stack: ["Java", "JavaScript", "Systems analysis"],
  },
  {
    role: "Data Analyst",
    company: "Desperta Energia",
    period: "Nov 2025 – Jan 2026",
    summary: "Built Power BI dashboards and Java/Python automations for the energy sector.",
    stack: ["Power BI", "Java", "Python"],
  },
  {
    role: "Front-End Designer & Data Analyst",
    company: "V4 Company",
    period: "Sep 2023 – Oct 2025",
    summary:
      "Designed landing pages and UI assets, then built automated dashboards for Google Ads and Meta Ads.",
    stack: ["UI/UX", "Google Ads", "Meta Ads"],
  },
  {
    role: "Automation & Vehicle Tracking Engineer",
    company: "Minas Track",
    period: "Nov 2024 – Feb 2025",
    summary:
      "Wrote Python automations and dashboards that raised operational efficiency by about 73%.",
    stack: ["Python", "Automation", "Dashboards"],
  },
  {
    role: "Software Engineer",
    company: "RCDNC",
    period: "Jun 2024 – Dec 2024",
    location: "Portugal",
    summary:
      "Built back-end features, database models and REST APIs for a mobile app in Portugal.",
    stack: ["REST APIs", "Database", "Back end"],
  },
  {
    role: "Junior Designer",
    company: "Fagammon · HIVE",
    period: "Mar 2023 – Jul 2023",
    summary: "Created the visual identity and marketing assets for the HIVE innovation project.",
    stack: ["Visual identity", "Marketing"],
  },
  {
    role: "Software Engineer & Technical Support",
    company: "ITShare",
    period: "Aug 2022 – Dec 2022",
    summary:
      "Supported Salesforce and DocuSign CLM for enterprise clients such as 3M and Claro.",
    stack: ["Salesforce", "DocuSign CLM"],
  },
];

const EDUCATION = [
  {
    course: "Information Systems",
    detail: "Bachelor's degree · Fagammon · 2020 – 2024",
  },
  {
    course: "Java Developer",
    detail: "Technical course · DIO · 2025",
  },
];

// Curva em degraus para o marcador surgir em saltos de pixel.
const pixelEase = (t) => Math.round(t * 3) / 3;

const markerVariants = {
  hidden: { scale: 0 },
  shown: { scale: 1, transition: { duration: 0.32, ease: pixelEase } },
};

export const Experience = () => {
  const logRef = useRef(null);
  const reduced = useReducedMotionPref();

  // Progresso do scroll ao longo da rota (0 no topo, 1 no fim).
  const { scrollYProgress } = useScroll({
    target: logRef,
    offset: ["start 70%", "end 55%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 28, mass: 0.35 });
  const headTop = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <section className={styles.section} id="experience" aria-labelledby="experience-heading">
      <PixelBackdrop variant="stars" distance={36} />
      <Container>
        <div className={styles.layout}>
          <div className={styles.intro}>
            <Reveal as="p" className={styles.kicker} y={16}>
              <PixelIcon name="diamond" size={12} className={styles.kickerIcon} />
              Career logbook
            </Reveal>
            <Reveal
              as="h2"
              id="experience-heading"
              className={styles.title}
              delay={0.05}
              y={22}
            >
              Experience
            </Reveal>
            <Reveal as="p" className={styles.lead} delay={0.1} y={22}>
              A short log of my voyage since 2022 — software, data and design, newest first.
            </Reveal>
          </div>

          <div className={styles.logWrap} ref={logRef}>
            <div className={styles.rail} aria-hidden="true">
              {!reduced && (
                <>
                  <motion.span className={styles.railFill} style={{ scaleY: progress }} />
                  <motion.span className={styles.railHead} style={{ top: headTop }} />
                </>
              )}
            </div>

            <ol
              key={reduced ? "static" : "animated"}
              className={styles.log}
              aria-label="Work experience, newest first"
            >
              {ROLES.map((item, index) => (
                <motion.li
                  key={`${item.company}-${item.period}`}
                  className={`${styles.stop} ${item.current ? styles.stopCurrent : ""}`}
                  initial={reduced ? false : "hidden"}
                  whileInView={reduced ? undefined : "shown"}
                  viewport={{ once: true, amount: 0.35 }}
                >
                  <motion.span
                    className={styles.marker}
                    aria-hidden="true"
                    variants={reduced ? undefined : markerVariants}
                  >
                    <span className={styles.markerDot} />
                  </motion.span>

                  <Reveal className={styles.stopInner} delay={Math.min(index * 0.04, 0.2)} y={20}>
                    <article className={`${styles.card} ${item.current ? styles.cardCurrent : ""}`}>
                      <div className={styles.cardTop}>
                        <span className={styles.period}>{item.period}</span>
                        {item.current && <span className={styles.currentTag}>Current</span>}
                      </div>
                      <h3 className={styles.role}>{item.role}</h3>
                      <p className={styles.company}>
                        <span>{item.company}</span>
                        {item.location && (
                          <span className={styles.location}>· {item.location}</span>
                        )}
                      </p>
                      <p className={styles.summary}>{item.summary}</p>
                      {item.stack.length > 0 && (
                        <ul
                          className={styles.stack}
                          aria-label={`Tools and skills: ${item.role} at ${item.company}`}
                        >
                          {item.stack.map((tool) => (
                            <li key={tool} className={styles.stackItem}>
                              {tool}
                            </li>
                          ))}
                        </ul>
                      )}
                    </article>
                  </Reveal>
                </motion.li>
              ))}
            </ol>
          </div>

          <div className={styles.side}>
            <Reveal
              as="aside"
              className={styles.sideCard}
              delay={0.05}
              y={22}
              aria-label="Education"
            >
              <h3 className={styles.sideTitle}>
                <PixelIcon name="monitor" size={15} className={styles.sideIcon} />
                Education
              </h3>
              <ul className={styles.eduList}>
                {EDUCATION.map((item) => (
                  <li key={item.course} className={styles.eduItem}>
                    <p className={styles.eduCourse}>{item.course}</p>
                    <p className={styles.eduMeta}>{item.detail}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className={styles.sideCard} delay={0.12} y={22}>
              <h3 className={styles.sideTitle}>
                <PixelIcon name="message" size={15} className={styles.sideIcon} />
                The full log
              </h3>
              <p className={styles.sideText}>
                Every role, course and detail — the long version lives on LinkedIn.
              </p>
              <a
                href="https://www.linkedin.com/in/linkfwee/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkBtn}
              >
                <SiLinkedin aria-hidden="true" />
                LinkedIn profile
                <PixelIcon name="arrowUpRight" size={14} />
              </a>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
};
