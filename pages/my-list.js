import { useEffect, useState } from "react";
import NavBar from "@/components/nav/navbar";
import Card from "@/components/card/card";

export default function MyListPage() {
  const [list, setList] = useState([]);

  const loadList = () => {
    const stored = JSON.parse(localStorage.getItem("myList") || "[]");
    setList(stored);
  };

  useEffect(() => {
    loadList();

    const handleFocus = () => loadList();
    window.addEventListener("focus", handleFocus);

    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  return (
    <div className="page-root">
      <NavBar />

      <main
        className="container main-content"
        style={{
          paddingTop: "100px",
          paddingBottom: "40px",
          minHeight: "100vh",
        }}
      >
        <h1
          style={{
            color: "white",
            marginBottom: "20px",
            fontSize: "2rem",
            fontWeight: "600",
          }}
        >
          My List
        </h1>

        {list.length === 0 && (
          <p style={{ color: "#bbb", fontSize: "1.1rem" }}>
            You haven’t added anything yet.
          </p>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: "20px",
          }}
        >
          {list.map((movie) => (
            <Card
              key={movie.id}
              id={movie.id}
              title={movie.title}
              subTitle={movie.subTitle}   
              imgUrl={movie.imgUrl}
              size="medium"
            />
          ))}
        </div>
      </main>
    </div>
  );
}
