import Image from "next/image";
import Link from "next/link";
import styles from "./card.module.css";

const Card = ({ imgUrl = "/static/fornow.svg", size = "medium", title, subTitle, id }) => {
  const sizeClass =
    size === "large" ? styles.large :
    size === "small" ? styles.small :
    styles.medium;

  const isLarge = size === "large";

  return (
    <Link
      href={{
        pathname: `/movie/${id}`,
        query: {
          title,
          imgUrl,
          subTitle
        }
      }}
      style={{ textDecoration: "none" }}
    >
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

        {(title || subTitle) && (
          <div className={styles.meta}>
            {title && <h3 className={styles.title}>{title}</h3>}
            {subTitle && <p className={styles.subtitle}>{subTitle}</p>}
          </div>
        )}
      </article>
    </Link>
  );
};

export default Card;
