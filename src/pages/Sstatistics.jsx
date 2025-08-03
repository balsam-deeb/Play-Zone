import React from "react";

function Statistics() {
  // Demo stats
  const stats = {
    minutes: 12345,
    topArtist: "DJ Aurora",
    topSong: "Dreamscape",
    albumsListened: 42,
  };

  return (
    <div className="statistics-page">
      <h1>My Listening Statistics</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.minutes}</div>
          <div className="stat-label">Minutes Listened</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.topArtist}</div>
          <div className="stat-label">Top Artist</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.topSong}</div>
          <div className="stat-label">Top Song</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.albumsListened}</div>
          <div className="stat-label">Albums Listened</div>
        </div>
      </div>
    </div>
  );
}

export default Statistics; 