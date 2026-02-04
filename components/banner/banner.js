import styles from "./banner.module.css";

export default function Banner(props) {
  const { title, subTitle, imgUrl } = props;

  const handlePlayClick = () => {
    console.log("Play clicked");
  };

  return (
    <div className={styles.banner}>
      <div
        className={styles.bannerImg}
        style={{ backgroundImage: `url(${imgUrl})` }}
      ></div>

      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <h1 className={styles.title}>{title}</h1>
        <h2 className={styles.subTitle}>{subTitle}</h2>

        <div className={styles.buttons}>
          <span className={styles.playBtn} onClick={handlePlayClick}>
            <img
              src="/static/play_arrow.svg"
              alt="Play icon"
              className={styles.playIcon}
            />
            Play
          </span>
        </div>
      </div>
    </div>
  );
}
