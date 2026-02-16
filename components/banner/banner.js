import { useState, useEffect } from "react";
import styles from "./banner.module.css";

// LocalStorage helpers (ID normalized to strings)
function getList() {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem("myList") || "[]");
}

function saveList(list) {
  localStorage.setItem("myList", JSON.stringify(list));
}

function addToList(movie) {
  const list = getList();
  const movieWithStringId = { ...movie, id: String(movie.id) };

  const exists = list.some((item) => String(item.id) === String(movie.id));
  if (!exists) {
    list.push(movieWithStringId);
    saveList(list);
  }
}

function removeFromList(id) {
  const list = getList().filter(
    (item) => String(item.id) !== String(id)
  );
  saveList(list);
}

function isInList(id) {
  const list = getList();
  return list.some((item) => String(item.id) === String(id));
}

export default function Banner(props) {
  const { title, subTitle, imgUrl, mode = "home", id } = props;

  const [showTrailer, setShowTrailer] = useState(false);
  const [added, setAdded] = useState(false);

  // Check if movie is already in list
  useEffect(() => {
    if (id) {
      setAdded(isInList(String(id)));
    }
  }, [id]);

  const handlePlayClick = () => {
    setShowTrailer(true);
  };

  const handleCloseTrailer = () => {
    setShowTrailer(false);
  };

  const handleToggleList = () => {
    if (added) {
      removeFromList(id);
      setAdded(false);
    } else {
      addToList({ id: String(id), title, subTitle, imgUrl });
      setAdded(true);
    }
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
          {mode === "home" && (
            <span className={styles.playBtn} onClick={handlePlayClick}>
              <img
                src="/static/play_arrow.svg"
                alt="Play icon"
                className={styles.playIcon}
              />
              Play
            </span>
          )}

          {mode === "movie" && (
            <span
              className={styles.playBtn}
              onClick={handleToggleList}
            >
              <img
                src={
                  added
                    ? "/static/bookmark_check.svg"
                    : "/static/bookmark_add.svg"
                }
                alt="Add icon"
                className={styles.playIcon}
              />
              {added ? "Added to List" : "Add to List"}
            </span>
          )}
        </div>
      </div>

      {/* TRAILER PANEL */}
      {mode === "home" && showTrailer && (
        <div className={styles.trailerPanel}>
          <button className={styles.closeBtn} onClick={handleCloseTrailer}>
            ✕
          </button>

          <iframe
            src="https://www.youtube.com/embed/b9EkMc79ZSU?autoplay=1"
            title="Stranger Things Trailer"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className={styles.trailerIframe}
          />
        </div>
      )}
    </div>
  );
}
