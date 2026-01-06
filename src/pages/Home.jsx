import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSongs } from "../features/songsSlice";
import SongCard from "../components/SongCard";
import Sidebar from "../components/Sidebar";

export default function Home() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((state) => state.songs);
  const [selectedGenre, setSelectedGenre] = useState("Pop");

  useEffect(() => {
    dispatch(fetchSongs());
  }, [dispatch]);

  const filteredSongs = list.filter(
    (song) => song.genre === selectedGenre
  );

  if (status === "loading") return <p>Loading songs...</p>;
  if (status === "failed") return <p>Error: {error}</p>;

  return (
    <div style={{ display: "flex" }}>
      <Sidebar selectedGenre={selectedGenre} setSelectedGenre={setSelectedGenre} />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: "20px",
          padding: "20px",
          flex: 1,
        }}
      >
        {filteredSongs.map((song) => (
          <SongCard key={song.key} song={song} />
        ))}
      </div>
    </div>
  );
}