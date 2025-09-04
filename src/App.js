import "./App.css";
import { useEffect, useRef, useState } from "react";
import ProfileCard from "./components/ProfileCard";

function App() {
  const [profiles, setProfiles] = useState([]);
  const [nextUrl, setNextUrl] = useState(null);
  const [fetchNext, setFetchNext] = useState(0);
  const container = useRef();

  useEffect(() => {
    fetch(!nextUrl ? "https://rickandmortyapi.com/api/character" : nextUrl)
      .then((res) => res.json())
      .then((data) => {
        setProfiles((prev) => [...prev, ...data.results]);
        setNextUrl(data.info.next);
      });
  }, [fetchNext]);

  useEffect(() => {
    container.current.addEventListener("scroll", () => {
      if (
        container.current.scrollLeft + container.current.clientWidth >=
        container.current.scrollWidth
      ) {
        setFetchNext((prev) => prev + 1);
      }
    });
  }, []);

  return (
    <div
      className="App"
      id="parentContainer"
      style={{ display: "flex", gap: "20px" }}
      ref={container}
    >
      {profiles.map((profile) => {
        return <ProfileCard profile={profile} />;
      })}
    </div>
  );
}

export default App;
