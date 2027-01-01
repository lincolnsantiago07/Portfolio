import { Container, Row, Col } from "react-bootstrap";
import logo from "../../assets/img/logo.jpeg";
import navIcon1 from "../../assets/img/nav-icon1.svg";
import navIcon2 from "../../assets/img/nav-icon2.svg";
import styles from "./Footer.module.css";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <Container>
        <Row className="align-items-center">

          <Col xs={12} sm={6}>
            <img
              className={styles.logo}
              src={logo}
              alt="Lincoln Santiago"
              width={50}
              height={50}
              loading="lazy"
              decoding="async"
            />
          </Col>

          <Col xs={12} sm={6} className="text-center text-sm-end">
            <div className={styles.social}>
              <a
                className={styles.socialLink}
                href="https://www.linkedin.com/in/linkfwee"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <img className={styles.socialImg} src={navIcon1} alt="" />
              </a>
              <a
                className={styles.socialLink}
                href="https://github.com/lincolnsantiago07"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <img className={styles.socialImg} src={navIcon2} alt="" />
              </a>
            </div>
            <p className={styles.copy}>
              © {new Date().getFullYear()} Lincoln Santiago. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};
