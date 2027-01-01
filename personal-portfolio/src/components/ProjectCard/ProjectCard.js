import { PixelIcon } from "../PixelIcon/PixelIcon";
import { Parallax } from "../Parallax/Parallax";
import styles from "./ProjectCard.module.css";

export const ProjectCard = ({
  title,
  description,
  imgUrl,
  repoUrl,
  category,
  distance = 16,
}) => {
  return (
    <Parallax as="li" className={styles.item} distance={distance}>
      <a
        href={repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.cardLink}
        aria-label={`Open ${title} repository on GitHub (opens in a new tab)`}
      >
        <article className={styles.card}>
          <div className={styles.imageWrapper}>
            <img
              className={styles.image}
              src={imgUrl}
              alt={`${title} — ${description} project preview`}
              width={960}
              height={600}
              loading="lazy"
              decoding="async"
            />
            {category && <span className={styles.category}>{category}</span>}
          </div>

          <div className={styles.content}>
            <div className={styles.header}>
              <h3 className={styles.title}>{title}</h3>
              <span className={styles.arrow} aria-hidden="true">
                <PixelIcon name="arrowUpRight" size={14} />
              </span>
            </div>
            <p className={styles.subtitle}>{description}</p>
          </div>
        </article>
      </a>
    </Parallax>
  );
};
