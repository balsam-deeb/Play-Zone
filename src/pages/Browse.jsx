import React, { useState } from "react";
import { Link } from "react-router-dom";

function Browse() {
    const [query, setQuery] = useState("");
    const genres = ["Pop", "Rock", "Hip-Hop", "Jazz", "Classical", "EDM", "Indie"];
    // Demo search results
    const results = [
    { id: 1, name: "Top Hits 2024", genre: "Pop" },
    { id: 2, name: "Chill Vibes", genre: "Indie" },
    { id: 3, name: "Workout Mix", genre: "EDM" },
    { id: 4, name: "Jazz Classics", genre: "Jazz" },
    { id: 5, name: "Rock Legends", genre: "Rock" },
    ].filter((pl) => pl.name.toLowerCase().includes(query.toLowerCase()));

    return (
        <div className="browse">
        <h1>Browse Music</h1>
        <input
            type="text"
            placeholder="Search for songs, artists, albums..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-bar"
        />
        <div className="genre-tags">
            {genres.map((g) => (
            <span key={g} className="genre-tag">{g}</span>
            ))}
        </div>
        <h2>Playlists & Albums</h2>
        <div className="playlist-list">
            {results.map((pl) => (
            <Link to={`/playlist/${pl.id}`} key={pl.id} className="playlist-card">
                <div className="playlist-title">{pl.name}</div>
                <div className="playlist-desc">Genre: {pl.genre}</div>
            </Link>
            ))}
        </div>
        </div>
    );
    }

export default Browse; 