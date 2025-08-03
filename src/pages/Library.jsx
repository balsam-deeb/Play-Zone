import React from "react";
import { Link } from "react-router-dom";

function Library() {
  // Demo user playlists
  const playlists = [
    { id: 1, name: "My Favorites", desc: "All your favorite tracks." },
    { id: 2, name: "Road Trip", desc: "Songs for your next adventure." },
  ];
  const likedSongs = [
    { id: 101, title: "Song A", artist: "Artist 1" },
    { id: 102, title: "Song B", artist: "Artist 2" },
  ];

  return (
    <div className="library">
      <h1>Your Library</h1>
      <h2>Your Playlists</h2>
      <div className="playlist-list">
        {playlists.length === 0 ? (
          <div>No playlists yet. <Link to="/browse">Browse music</Link> to create one!</div>
        ) : (
          playlists.map((pl) => (
            <Link to={`/playlist/${pl.id}`} key={pl.id} className="playlist-card">
              <div className="playlist-title">{pl.name}</div>
              <div className="playlist-desc">{pl.desc}</div>
            </Link>
          ))
        )}
      </div>
      <h2>Liked Songs</h2>
      <ul className="liked-songs-list">
        {likedSongs.length === 0 ? (
          <li>No liked songs yet.</li>
        ) : (
          likedSongs.map((song) => (
            <li key={song.id}>{song.title} - {song.artist}</li>
          ))
        )}
      </ul>
    </div>
  );
}

export default Library; 