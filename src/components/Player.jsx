import React from "react";
import { useSelector } from "react-redux";

export default function Player() {
  const { currentSong } = useSelector((state) => state.songs);

  if (!currentSong) return null;

  return (
    <div style={{ position: "fixed", bottom: 0, width: "100%", background: "#eee", padding: "10px", textAlign: "center" }}>
      <h3>Now Playing: {currentSong.title}</h3>
      <audio
        src={currentSong.audio}   // ← make sure it points to 'audio' field
        controls
        autoPlay
        style={{ width: "80%" }}
      />
    </div>
  );
}