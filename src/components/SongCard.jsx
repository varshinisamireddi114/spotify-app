import React from "react";
import { useDispatch } from "react-redux";
import { setCurrentSong } from "../features/songsSlice";

export default function SongCard({ song }) {
  const dispatch = useDispatch();

  return (
    <div
      onClick={() => dispatch(setCurrentSong(song))}
      style={{
        cursor: "pointer",
        margin: "10px",
        border: "1px solid #ccc",
        padding: "10px",
        borderRadius: "8px",
        width: "150px",
        textAlign: "center",
      }}
    >
      <img
        src={song.images.coverart}
        alt={song.title}
        style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "8px" }}
      />
      <h3>{song.title}</h3>
      <p>{song.subtitle}</p>
    </div>
  );
}