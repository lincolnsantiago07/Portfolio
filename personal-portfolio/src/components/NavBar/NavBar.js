import { useState, useEffect } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import logo from "../../assets/img/logo.jpeg";
import navIcon1 from "../../assets/img/nav-icon1.svg";
import navIcon2 from "../../assets/img/nav-icon2.svg";
import { HashLink } from "react-router-hash-link";
import { motion } from "framer-motion";
import styles from "./NavBar.module.css";

export const NavBar = () => {
  const [activeLink, setActiveLink] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onUpdateActiveLink = (value) => setActiveLink(value);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0, x: "-50%" }}
      animate={{ y: 0, opacity: 1, x: "-50%" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={styles.navbarWrapper}
    >
      <Navbar
        expand="lg"
        className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ""}`}
      >
        <Container fluid>
          <Navbar.Brand
            as={HashLink}
            smooth
            to="#home"
            className={styles.brand}
            onClick={() => onUpdateActiveLink("home")}
          >
            <img className={styles.brandImg} src={logo} alt="Lincoln Santiago — go to top" />
          </Navbar.Brand>

          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            aria-label="Toggle navigation"
            className={styles.toggler}
          >
            <span className={styles.togglerIcon} />
          </Navbar.Toggle>

          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="mx-auto">
              <Nav.Link
                as={HashLink}
                smooth
                to="#home"
                className={`${styles.navLink} ${activeLink === "home" ? styles.navLinkActive : ""}`}
                onClick={() => onUpdateActiveLink("home")}
              >
                Home
              </Nav.Link>

              <Nav.Link
                as={HashLink}
                smooth
                to="#skills"
                className={`${styles.navLink} ${activeLink === "skills" ? styles.navLinkActive : ""}`}
                onClick={() => onUpdateActiveLink("skills")}
              >
                Skills
              </Nav.Link>

              <Nav.Link
                as={HashLink}
                smooth
                to="#projects"
                className={`${styles.navLink} ${activeLink === "projects" ? styles.navLinkActive : ""}`}
                onClick={() => onUpdateActiveLink("projects")}
              >
                Projects
              </Nav.Link>
            </Nav>

            <div className={styles.navbarRight}>
              <div className={styles.social}>
                <a
                  className={styles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://www.linkedin.com/in/linkfwee"
                >
                  <img className={styles.socialImg} src={navIcon1} alt="LinkedIn" />
                </a>
                <a
                  className={styles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://github.com/lincolnsantiago07"
                >
                  <img className={styles.socialImg} src={navIcon2} alt="GitHub" />
                </a>
              </div>

              <HashLink smooth to="#connect">
                <button className={styles.ctaBtn}>
                  <span>Let’s Talk</span>
                </button>
              </HashLink>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </motion.header>
  );
};