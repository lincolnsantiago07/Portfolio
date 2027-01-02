import { PixelIcon } from "../PixelIcon/PixelIcon";
import { Parallax } from "../Parallax/Parallax";
import styles from "./ProjectCard.module.css";

export const ProjectCard = ({
  title,
  description,
  imgUrl,
  repoUrl,
  repoName,
  category,
  stack = [],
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
              alt={`${title} — pixel art cover`}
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
            {repoName && (
              <p className={styles.repo} title={repoUrl}>
                <span className={styles.repoLabel}>repo</span>
                <span className={styles.repoName}>{repoName}</span>
              </p>
            )}
            {stack.length > 0 && (
              <ul className={styles.stack} aria-label={`${title} stack`}>
                {stack.map((item) => (
                  <li key={item} className={styles.stackItem}>
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </article>
      </a>
    </Parallax>
  );
};
