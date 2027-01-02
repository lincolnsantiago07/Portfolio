import { useState, useEffect, useCallback } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { motion, useScroll } from "framer-motion";
import { useLenis } from "lenis/react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { PixelLogo } from "../PixelArt/PixelLogo";
import { PixelIcon } from "../PixelIcon/PixelIcon";
import { useSectionScroll } from "../../hooks/useSectionScroll";
import { toggleMotion, useReducedMotionPref } from "../../hooks/useMotionPreference";
import styles from "./NavBar.module.css";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
];

const SPY_IDS = [...NAV_LINKS.map((link) => link.id), "connect"];

export const NavBar = () => {
  const [activeLink, setActiveLink] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const scrollTo = useSectionScroll();
  const lenis = useLenis();
  const prefersReduced = useReducedMotionPref();
  const { scrollYProgress } = useScroll();

  const handleNav = useCallback(
    (event, id) => {
      event.preventDefault();
      setExpanded(false);
      setActiveLink(id);
      scrollTo(`#${id}`);
    },
    [scrollTo]
  );

  // Estado "scrolled" + link ativo conforme a seção visível
  useEffect(() => {
    let positions = [];

    // Ordena pela posição real na página: a ordem das seções pode não ser
    // a mesma da lista de links (ex.: contato vem antes de experiência).
    const readPositions = () =>
      SPY_IDS.map((id) => {
        const el = document.getElementById(id);
        return {
          id,
          top: el ? el.getBoundingClientRect().top + window.scrollY : Number.POSITIVE_INFINITY,
        };
      }).sort((a, b) => a.top - b.top);

    const update = () => {
      setScrolled(window.scrollY > 24);
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current = "home";
      for (const item of positions) {
        if (item.top <= marker) current = item.id;
      }
      setActiveLink(current);
    };

    const onResize = () => {
      positions = readPositions();
      update();
    };

    positions = readPositions();
    update();

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    // fontes/layout podem deslocar as seções depois do primeiro paint
    const settle = window.setTimeout(onResize, 800);

    return () => {
      window.clearTimeout(settle);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Trava o scroll com o menu mobile aberto (o Lenis controla a roda; no toque o overflow hidden segura)
  useEffect(() => {
    if (!lenis) return undefined;
    if (expanded) {
      lenis.stop();
      return () => lenis.start();
    }
    lenis.start();
    return undefined;
  }, [expanded, lenis]);

  // Fecha o menu mobile se a tela crescer para o layout desktop
  useEffect(() => {
    if (!expanded) return undefined;
    const mq = window.matchMedia("(min-width: 992px)");
    const onChange = (event) => {
      if (event.matches) setExpanded(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [expanded]);

  // Fecha o menu com Esc
  useEffect(() => {
    if (!expanded) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expanded]);

  return (
    <motion.header
      initial={prefersReduced ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={styles.navbarWrapper}
    >
      <Navbar
        expand="lg"
        expanded={expanded}
        onToggle={(isOpen) => setExpanded(isOpen)}
        className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ""} ${
          expanded ? styles.navbarOpen : ""
        }`}
      >
        {!prefersReduced && (
          <motion.span
            className={styles.progress}
            style={{ scaleX: scrollYProgress }}
            aria-hidden="true"
          />
        )}
        <Container fluid className={styles.navInner}>
          <Navbar.Brand
            href="#home"
            onClick={(event) => handleNav(event, "home")}
            className={styles.brand}
            aria-label="Lincoln Santiago — back to top"
          >
            <PixelLogo className={styles.brandMark} size={28} />
            <span className={styles.brandName}>
              Lincoln<span className={styles.brandRest}> Santiago</span>
            </span>
          </Navbar.Brand>

          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            aria-expanded={expanded}
            aria-label={expanded ? "Close navigation" : "Open navigation"}
            className={styles.toggler}
          >
            <span className={styles.togglerIcon} aria-hidden="true" />
          </Navbar.Toggle>

          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className={styles.navList}>
              {NAV_LINKS.map((link) => {
                const isActive = activeLink === link.id;
                return (
                  <Nav.Link
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(event) => handleNav(event, link.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                  >
                    {link.label}
                  </Nav.Link>
                );
              })}
            </Nav>

            <div className={styles.navbarRight}>
              <div className={styles.social}>
                <button
                  type="button"
                  className={`${styles.socialLink} ${styles.motionToggle} ${
                    prefersReduced ? styles.motionToggleOff : ""
                  }`}
                  onClick={toggleMotion}
                  aria-label={prefersReduced ? "Turn animations on" : "Turn animations off"}
                  title={prefersReduced ? "Animations off" : "Animations on"}
                >
                  <PixelIcon name={prefersReduced ? "play" : "pause"} size={14} />
                </button>
                <a
                  className={styles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://www.linkedin.com/in/linkfwee"
                  aria-label="LinkedIn profile (opens in a new tab)"
                >
                  <SiLinkedin aria-hidden="true" />
                </a>
                <a
                  className={styles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://github.com/lincolnsantiago07"
                  aria-label="GitHub profile (opens in a new tab)"
                >
                  <SiGithub aria-hidden="true" />
                </a>
              </div>

              <a
                href="#connect"
                onClick={(event) => handleNav(event, "connect")}
                className={styles.ctaBtn}
              >
                Let’s talk
              </a>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </motion.header>
  );
};
