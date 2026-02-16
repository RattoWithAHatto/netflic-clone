import { useEffect, useState } from "react";
import Head from "next/head";
import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/nextjs";

import NavBar from "@/components/nav/navbar";
import Banner from "@/components/banner/banner";
import Card from "@/components/card/card";

// Import movie data
import disney from "@/lib/disney";
import discover from "@/lib/discover";
import newMovies from "@/lib/new";

export default function Home() {
  const [rewatch, setRewatch] = useState([]);

  // Load dynamic rewatch list from localStorage
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("rewatch") || "[]");
    setRewatch(stored);
  }, []);

  return (
    <>
      <SignedIn>
        <div className="page-root">
          <Head>
            <title>NETFLIX_clone</title>
            <meta name="description" content="Netflix style UI clone" />
          </Head>

          <NavBar />

          <main className="container main-content">
            <Banner
              title="Stranger Things"
              subTitle="Every ending has a beginning."
              imgUrl="https://image.tmdb.org/t/p/original/49WJfeN0moxb9IPfGn8AIqMGskD.jpg"
              mode="home"
            />

            {/* DISNEY – LARGE */}
            <section className="card-stack" aria-label="Disney content">
              <h2 className="text-xl font-semibold mb-2">Disney</h2>
              <div className="row-scroll">
                {disney.map((movie) => (
                  <Card
                    key={movie.id}
                    id={movie.id}
                    title={movie.title}
                    imgUrl={movie.imgUrl}
                    size="large"
                  />
                ))}
              </div>
            </section>

            {/* DISCOVER – MEDIUM */}
            <section className="card-stack" aria-label="Discover content">
              <h2 className="text-xl font-semibold mb-2">Discover</h2>
              <div className="row-scroll">
                {discover.map((movie) => (
                  <Card
                    key={movie.id}
                    id={movie.id}
                    title={movie.title}
                    imgUrl={movie.imgUrl}
                    size="medium"
                  />
                ))}
              </div>
            </section>

            {/* NEW – SMALL */}
            <section className="card-stack" aria-label="New content">
              <h2 className="text-xl font-semibold mb-2">New</h2>
              <div className="row-scroll">
                {newMovies.map((movie) => (
                  <Card
                    key={movie.id}
                    id={movie.id}
                    title={movie.title}
                    imgUrl={movie.imgUrl}
                    size="small"
                  />
                ))}
              </div>
            </section>

            {/* REWATCH – SMALL (Dynamic) */}
            <section className="card-stack" aria-label="Rewatch content">
              <h2 className="text-xl font-semibold mb-2">Rewatch</h2>
              <div className="row-scroll">
                {rewatch.length === 0 && (
                  <p style={{ color: "#bbb", fontSize: "1rem" }}>
                    Nothing here yet. Start watching something.
                  </p>
                )}

                {rewatch.map((movie) => (
                  <Card
                    key={movie.id}
                    id={movie.id}
                    title={movie.title}
                    subTitle={movie.subTitle}
                    imgUrl={movie.imgUrl}
                    size="small"
                  />
                ))}
              </div>
            </section>
          </main>
        </div>
      </SignedIn>

      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  );
}
