import Image from "next/image";
import styles from "./card.module.css";

const Card = ({ imgUrl = "/static/fornow.svg", size = "medium", title, subtitle }) => {
  const sizeClass =
    size === "large" ? styles.large :
    size === "small" ? styles.small :
    styles.medium;

  const isLarge = size === "large";

  return (
    <article
      className={`${styles.card} ${sizeClass}`}
      tabIndex={0}
      aria-label={title || "media card"}
    >
      <div className={styles.imageWrap}>
        <Image
          src={imgUrl}
          alt={title || "card image"}
          fill
          sizes="(max-width: 480px) 100vw, (max-width: 1024px) 33vw, 200px"
          style={{ objectFit: "cover" }}
          priority={isLarge}
          {...(!isLarge && { loading: "lazy" })}
        />
        <div className={styles.overlay} />
      </div>

      {(title || subtitle) && (
        <div className={styles.meta}>
          {title && <h3 className={styles.title}>{title}</h3>}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
      )}
    </article>
  );
};

export default Card;
