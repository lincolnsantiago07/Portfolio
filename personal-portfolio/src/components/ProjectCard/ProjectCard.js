import { Col } from "react-bootstrap";
import { ArrowUpRight } from "react-bootstrap-icons";
import { motion } from "framer-motion";
import styles from "./ProjectCard.module.css";

export const ProjectCard = ({ title, description, imgUrl, repoUrl }) => {
  return (
    <Col xs={12} md={6}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
        className={styles.cardWrapper}
      >
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cardLink}
          aria-label={`Open ${title} repository on GitHub`}
        >
          <div className={styles.card}>
            <div className={styles.imageWrapper}>
              <img
                className={styles.image}
                src={imgUrl}
                alt={`${title} — print do projeto ${description}`}
                width={960}
                height={600}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className={styles.content}>
              <div className={styles.header}>
                <h4 className={styles.title}>{title}</h4>
                <ArrowUpRight className={styles.icon} />
              </div>
              <span className={styles.subtitle}>{description}</span>
            </div>
          </div>
        </a>
      </motion.div>
    </Col>
  );
};
