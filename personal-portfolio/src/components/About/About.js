import { Container } from "react-bootstrap";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { PixelIcon } from "../PixelIcon/PixelIcon";
import { PixelBackdrop } from "../Decor/PixelBackdrop";
import { Parallax } from "../Parallax/Parallax";
import { Reveal } from "../Reveal/Reveal";
import logo from "../../assets/img/logo.jpeg";
import styles from "./About.module.css";

export const About = () => {
  return (
    <section className={styles.section} id="about" aria-labelledby="about-heading">
      <PixelBackdrop variant="map" distance={42} />
      <Container>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <Reveal as="h2" id="about-heading" className={styles.title} y={22}>
              About
            </Reveal>

            <Reveal as="p" className={styles.lead} delay={0.06} y={24}>
              I&apos;m a fullstack developer who likes the whole path of a feature: the API, the
              database, and the screen at the end of it.
            </Reveal>

            <Reveal as="p" delay={0.12} y={24}>
              Most of my projects run on Java and Spring Boot with PostgreSQL on the back end, and
              React on the front. I also work with data scraping and automation — turning messy
              sources into something an app can use.
            </Reveal>

            <Reveal as="p" delay={0.18} y={24}>
              Right now I&apos;m sharpening my DevOps and security basics. The skill bars below are
              an honest snapshot of where I stand today.
            </Reveal>

            <Reveal className={styles.links} delay={0.24} y={24}>
              <a
                href="https://github.com/lincolnsantiago07"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkBtn}
              >
                <SiGithub aria-hidden="true" />
                GitHub
                <PixelIcon name="arrowUpRight" size={14} />
              </a>
              <a
                href="https://www.linkedin.com/in/linkfwee"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkBtn}
              >
                <SiLinkedin aria-hidden="true" />
                LinkedIn
                <PixelIcon name="arrowUpRight" size={14} />
              </a>
            </Reveal>
          </div>

          <Reveal className={styles.cardWrap} delay={0.1} y={28}>
            <Parallax as="aside" className={styles.card} aria-label="Profile summary" distance={36}>
              <div className={styles.cardTop}>
                <img
                  className={styles.avatar}
                  src={logo}
                  alt="Lincoln Santiago's avatar"
                  width={72}
                  height={72}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <p className={styles.cardName}>Lincoln Santiago</p>
                  <p className={styles.cardRole}>Fullstack developer</p>
                </div>
              </div>

              <dl className={styles.facts}>
                <div className={styles.fact}>
                  <dt>Back end</dt>
                  <dd>Java · Spring Boot · PostgreSQL</dd>
                </div>
                <div className={styles.fact}>
                  <dt>Front end</dt>
                  <dd>React · responsive interfaces</dd>
                </div>
                <div className={styles.fact}>
                  <dt>Data</dt>
                  <dd>Scraping · automation</dd>
                </div>
                <div className={styles.fact}>
                  <dt>Status</dt>
                  <dd>
                    <span className={styles.dot} aria-hidden="true" />
                    Open to work
                  </dd>
                </div>
              </dl>
            </Parallax>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};
