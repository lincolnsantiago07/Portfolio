import { Container } from "react-bootstrap";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { PixelIcon } from "../PixelIcon/PixelIcon";
import logo from "../../assets/img/logo.jpeg";
import styles from "./About.module.css";

export const About = () => {
  return (
    <section className={styles.section} id="about" aria-labelledby="about-heading">
      <Container>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <h2 id="about-heading" className={styles.title}>
              About
            </h2>

            <p className={styles.lead}>
              I&apos;m a fullstack developer who likes the whole path of a feature: the API, the
              database, and the screen at the end of it.
            </p>

            <p>
              Most of my projects run on Java and Spring Boot with PostgreSQL on the back end, and
              React on the front. I also work with data scraping and automation — turning messy
              sources into something an app can use.
            </p>

            <p>
              Right now I&apos;m sharpening my DevOps and security basics. The skill bars below are
              an honest snapshot of where I stand today.
            </p>

            <div className={styles.links}>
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
            </div>
          </div>

          <aside className={styles.card} aria-label="Profile summary">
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
          </aside>
        </div>
      </Container>
    </section>
  );
};
