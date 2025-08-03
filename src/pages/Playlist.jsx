import React from "react";
import { useParams } from "react-router-dom";

function Playlist() {
    const { id } = useParams();
    // Demo playlist data
    const playlist = {
        name: `Playlist ${id}`,
        desc: "A collection of awesome tracks for every mood.",
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=facearea&w=400&h=400&q=80",
        songs: [
        { id: 1, title: "Song A", artist: "Artist 1", duration: "3:45" },
        { id: 2, title: "Song B", artist: "Artist 2", duration: "4:12" },
        { id: 3, title: "Song C", artist: "Artist 3", duration: "2:58" },
        ],
    };

    return (
        <div className="playlist-detail">
        <div className="playlist-header">
            <img src={playlist.cover} alt="cover" className="playlist-cover" />
            <div>
            <h1>{playlist.name}</h1>
            <p>{playlist.desc}</p>
            </div>
        </div>
        <ul>
            {playlist.songs.map((song) => (
            <li key={song.id}>
                <span>{song.title} - {song.artist}</span>
                <span>{song.duration}</span>
                <button>Play</button>
            </li>
            ))}
        </ul>
        </div>
    );
}

export default Playlist; 