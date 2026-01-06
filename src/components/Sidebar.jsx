import React from "react";

const genres = ["Pop", "Hip-Hop", "Rock", "Jazz", "Classical"];

export default function Sidebar({ selectedGenre, setSelectedGenre }) {
  return (
    <div
      style={{
        width: "200px",
        background: "#1db954",
        color: "white",
        padding: "20px",
        height: "100vh",
      }}
    >
      <h2>Genres</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {genres.map((genre) => (
          <li
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            style={{
              padding: "10px",
              cursor: "pointer",
              background: selectedGenre === genre ? "#1ed760" : "transparent",
              borderRadius: "5px",
              marginBottom: "5px",
            }}
          >
            {genre}
          </li>
        ))}
      </ul>
    </div>
  );
}