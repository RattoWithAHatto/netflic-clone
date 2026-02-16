import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import NavBar from "@/components/nav/navbar";
import Banner from "@/components/banner/banner";

export default function MoviePage() {
  const router = useRouter();
  const { id, title: queryTitle, imgUrl: queryImg, subTitle: querySubtitle } = router.query;

  const [title, setTitle] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [trailerId, setTrailerId] = useState(null);

  // Load data from query once router is ready
  useEffect(() => {
    if (!router.isReady) return;

    setTitle(queryTitle || "");
    setImgUrl(queryImg || "");
    setSubTitle(querySubtitle || "");
  }, [router.isReady, queryTitle, queryImg, querySubtitle]);

  // ⭐ Save movie to Rewatch list
  useEffect(() => {
    if (!router.isReady) return;

    const movie = {
      id,
      title: queryTitle,
      subTitle: querySubtitle,
      imgUrl: queryImg,
    };

    const stored = JSON.parse(localStorage.getItem("rewatch") || "[]");

    const exists = stored.some((m) => m.id === id);
    if (!exists) {
      stored.unshift(movie);
      localStorage.setItem("rewatch", JSON.stringify(stored));
    }
  }, [router.isReady, id, queryTitle, querySubtitle, queryImg]);

  // Fetch YouTube trailer once title is ready
  useEffect(() => {
    if (!router.isReady) return;

    const safeTitle = title?.trim();

    // Prevent invalid YouTube queries
    if (!safeTitle || safeTitle.length < 2) {
      console.log("Skipping YouTube search — invalid title:", safeTitle);
      return;
    }

    async function fetchTrailer() {
      try {
        const apiKey = process.env.NEXT_PUBLIC_YT_API_KEY;

        const res = await fetch(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=1&q=${encodeURIComponent(
            safeTitle + " official trailer"
          )}&key=${apiKey}`
        );

        const data = await res.json();

        console.log("YT KEY:", apiKey);
        console.log("YT RESPONSE:", data);

        const video = data.items?.[0];

        if (video?.id?.videoId) {
          setTrailerId(video.id.videoId);
        } else {
          setTrailerId("dQw4w9WgXcQ");
        }
      } catch (err) {
        console.error("Trailer fetch error:", err);
        setTrailerId("dQw4w9WgXcQ");
      }
    }

    fetchTrailer();
  }, [router.isReady, title]);

  return (
    <div className="page-root">
      <NavBar />

      <main className="container main-content">
        <Banner
          id={id}
          title={title}
          subTitle={subTitle}
          imgUrl={imgUrl}
          mode="movie"
        />

        <section style={{ marginTop: "40px" }}>
          <h2 className="text-xl font-semibold mb-4">Trailer</h2>

          {!trailerId && <p className="text-muted">Loading trailer…</p>}

          {trailerId && (
            <div
              style={{
                position: "relative",
                paddingBottom: "56.25%",
                height: 0,
                overflow: "hidden",
                borderRadius: "12px",
                boxShadow: "0 12px 30px rgba(0,0,0,0.6)",
              }}
            >
              <iframe
                src={`https://www.youtube.com/embed/${trailerId}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                }}
              />
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
