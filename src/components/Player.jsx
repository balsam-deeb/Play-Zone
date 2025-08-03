import React from "react";

function Player() {
  // For demo, static song info
    return (
        <div className="player">
        <div className="player-info">
            <span>Song Title</span> - <span>Artist</span>
        </div>
        <div className="player-controls">
            <button>⏮️</button>
            <button>▶️</button>
            <button>⏭️</button>
        </div>
        <div className="player-volume">
            <input type="range" min="0" max="100" />
        </div>
        </div>
    );
}

export default Player; 