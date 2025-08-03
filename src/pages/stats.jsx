import React, { useState, useMemo, useEffect } from 'react';

const getSeason = (date) => {
  const month = date.getMonth() + 1;
  if ([12, 1, 2].includes(month)) return 'Winter';
  if ([3, 4, 5].includes(month)) return 'Spring';
  if ([6, 7, 8].includes(month)) return 'Summer';
  if ([9, 10, 11].includes(month)) return 'Fall';
  return 'Unknown';
};

const TIME_RANGES = {
  '4w': 4 * 7 * 24 * 60 * 60 * 1000,
  '6m': 180 * 24 * 60 * 60 * 1000,
  '1y': 365 * 24 * 60 * 60 * 1000,
  'all': Infinity,
};

const TimeRangeLabels = {
  '4w': 'Last 4 weeks',
  '6m': 'Last 6 months',
  '1y': 'Last 1 year',
  'all': 'Since Always',
};

const NAV_TABS = {
  general: 'General Stats',
  artist: 'Artist Stats',
};


function Stats() {
  const [userHistory, setData] = useState([]);

  useEffect(() => {
    const dater = async () => {
      const jsoner = await fetch('/spotify.json');
      const daterer = await jsoner.json()
      setData(daterer)
    }


    dater()
  }, [])

  const [activeTab, setActiveTab] = useState('general');
  const [timeRange, setTimeRange] = useState('all');
  const [selectedArtist, setSelectedArtist] = useState(null);

  const filteredPlays = useMemo(() => {
    const now = new Date("2024-1-1");
    const rangeLimit = TIME_RANGES[timeRange];
    return userHistory.filter(entry => {
      if (!entry.ts) return timeRange === 'all';
      const tsMs = new Date(entry.ts).getTime();
      return now - tsMs <= rangeLimit;
    });
  }, [timeRange, userHistory]);

  const totalPlays = useMemo(() => filteredPlays.filter(p => p.ms_played > 0).length, [filteredPlays]);

  const uniqueSongs = useMemo(() => {
    const set = new Set();
    filteredPlays.forEach(p => {
      if (p.master_metadata_track_name) set.add(p.master_metadata_track_name);
    });
    return set.size;
  }, [filteredPlays]);

  const totalMinutes = useMemo(() => {
    const totalMs = filteredPlays.reduce((acc, p) => acc + (p.ms_played || 0), 0);
    return Math.round(totalMs / 60000);
  }, [filteredPlays]);

  const averageDailyListening = useMemo(() => {
    const daySet = new Set();
    filteredPlays.forEach(p => {
      if (p.ts) {
        const dayStr = new Date(p.ts).toISOString().slice(0, 10);
        daySet.add(dayStr);
      }
    });
    const totalDays = daySet.size || 1;
    return Math.round(totalMinutes / totalDays);
  }, [filteredPlays, totalMinutes]);

  const timeOfDayData = useMemo(() => {
    const hourMap = new Array(24).fill(0);
    filteredPlays.forEach(p => {
      if (p.ts) {
        const hour = new Date(p.ts).getHours();
        hourMap[hour] += (p.ms_played || 0);
      }
    });
    return hourMap;
  }, [filteredPlays]);

  const seasonsData = useMemo(() => {
    const seasonsMap = { Winter: 0, Spring: 0, Summer: 0, Fall: 0 };
    filteredPlays.forEach(p => {
      if (p.ts) {
        const season = getSeason(new Date(p.ts));
        seasonsMap[season] += (p.ms_played || 0);
      }
    });
    return seasonsMap;
  }, [filteredPlays]);

  const topArtists = useMemo(() => {
    const artistPlayMap = {};
    filteredPlays.forEach(p => {
      const artist = p.master_metadata_album_artist_name || 'Unknown Artist';
      if (p.ms_played > 0) {
        artistPlayMap[artist] = (artistPlayMap[artist] || 0) + 1;
      }
    });
    const sorted = Object.entries(artistPlayMap)
      .map(([name, plays]) => ({ name, plays }))
      .sort((a, b) => b.plays - a.plays)
      .slice(0, 100);
    return sorted;
  }, [filteredPlays]);

  const topSongs = useMemo(() => {
    const songPlayMap = {};
    filteredPlays.forEach(p => {
      const key = p.master_metadata_track_name || 'Unknown Song';
      if (p.ms_played > 0) {
        songPlayMap[key] = (songPlayMap[key] || 0) + p.ms_played;
      }
    });
    const sorted = Object.entries(songPlayMap)
      .map(([title, msPlayed]) => ({ title, msPlayed }))
      .sort((a, b) => b.msPlayed - a.msPlayed)
      .slice(0, 100);
    return sorted;
  }, [filteredPlays]);

  const artistStats = useMemo(() => {
    if (!selectedArtist) return null;
    const allPlaysForArtist = userHistory.filter(p =>
      (p.master_metadata_album_artist_name || '').toLowerCase() === selectedArtist.toLowerCase() && p.ms_played > 0);

    const totalPlaysArtist = allPlaysForArtist.length;

    const uniqueSongsSet = new Set();
    allPlaysForArtist.forEach(p => {
      if (p.master_metadata_track_name) uniqueSongsSet.add(p.master_metadata_track_name);
    });
    const uniqueSongsCount = uniqueSongsSet.size;

    const totalMinutesArtist = Math.round(allPlaysForArtist.reduce((acc, p) => acc + p.ms_played, 0) / 60000);

    const totalPlaysAll = userHistory.filter(p => p.ms_played > 0).length;
    const percentagePlays = totalPlaysAll ? ((totalPlaysArtist / totalPlaysAll) * 100).toFixed(1) : 0;

    const songMap = {};
    allPlaysForArtist.forEach(p => {
      const title = p.master_metadata_track_name || 'Unknown Song';
      songMap[title] = (songMap[title] || 0) + p.ms_played;
    });
    const topSongsArtist = Object.entries(songMap)
      .map(([title, msPlayed]) => ({ title, msPlayed }))
      .sort((a, b) => b.msPlayed - a.msPlayed)
      .slice(0, 20);

    const artistGlobalPlaysMap = {};
    userHistory.forEach(p => {
      if (p.ms_played > 0) {
        const artistName = p.master_metadata_album_artist_name || 'Unknown Artist';
        artistGlobalPlaysMap[artistName] = (artistGlobalPlaysMap[artistName] || 0) + 1;
      }
    });
    const sortedArtistsAll = Object.entries(artistGlobalPlaysMap)
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);
    const artistRank = sortedArtistsAll.findIndex(name => name.toLowerCase() === selectedArtist.toLowerCase()) + 1;

    const seasonsMap = { Winter: 0, Spring: 0, Summer: 0, Fall: 0 };
    allPlaysForArtist.forEach(p => {
      if (p.ts) {
        const season = getSeason(new Date(p.ts));
        seasonsMap[season] += p.ms_played;
      }
    });

    return {
      totalPlays: totalPlaysArtist,
      uniqueSongs: uniqueSongsCount,
      totalMinutes: totalMinutesArtist,
      percentageOfPlays: percentagePlays,
      topSongs: topSongsArtist,
      artistRank: artistRank > 0 ? artistRank : 'N/A',
      seasonsData: seasonsMap,
    };
  }, [selectedArtist, userHistory]);

  const onSelectArtist = (artistName) => {
    setSelectedArtist(artistName);
    setActiveTab('artist');
  };

  return (
    <div className="app-container">
      <header>
        <h1>PlayZone - Spotify User Stats</h1>
      </header>

      <nav role="tablist" aria-label="Main Navigation Tabs">
        {Object.entries(NAV_TABS).map(([key, label]) => (
          <button
            key={key}
            role="tab"
            aria-selected={activeTab === key}
            onClick={() => setActiveTab(key)}
            className={activeTab === key ? 'active' : ''}
          >
            {label}
          </button>
        ))}
      </nav>

      {activeTab === 'general' && (
        <div className="filter-dropdown">
          <label htmlFor="timeRangeFilter">Filter time range:</label>
          <select
            id="timeRangeFilter"
            value={timeRange}
            onChange={e => setTimeRange(e.target.value)}
          >
            {Object.entries(TimeRangeLabels).map(([key, label]) => (
              <option value={key} key={key}>{label}</option>
            ))}
          </select>
        </div>
      )}

      {activeTab === 'general' && (
        <>
          <section aria-label="Summary statistics" className="stats-summary">
            <div>
              <h4>Total Plays</h4>
              <p>{totalPlays.toLocaleString()}</p>
            </div>
            <div>
              <h4>Different Songs</h4>
              <p>{uniqueSongs.toLocaleString()}</p>
            </div>
            <div>
              <h4>Total Listening Time (minutes)</h4>
              <p>{totalMinutes.toLocaleString()}</p>
            </div>
            <div>
              <h4>Average Daily Listening (minutes)</h4>
              <p>{averageDailyListening.toLocaleString()}</p>
            </div>
          </section>

          <section aria-label="Time of Day Listening Chart" className="chart-container">
            <h3 className="chart-title">When do you listen most? (Time of Day)</h3>
            <TimeOfDayChart data={timeOfDayData} />
           </section>

          <section aria-label="Season Listening Chart" className="chart-container">
            <h3 className="chart-title">When do you listen most? (Seasons)</h3>
            <SeasonsChart data={seasonsData} />
          </section>

          <section aria-label="Top Artists" className="list-section">
            <h3>Top 100 Artists</h3>
            <ul>
              {topArtists.map(({ name, plays }, idx) => (
                <li key={name}>
                  <button
                    onClick={() => onSelectArtist(name)}
                    style={{ background: 'none', border: 'none', color: '#1DB954', cursor: 'pointer', textAlign: 'left', width: '100%' }}
                  >
                    {idx + 1}. {name}
                  </button>
                  <span>{plays} plays</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-label="Top Songs" className="list-section">
            <h3>Top 100 Songs by Listening Time</h3>
            <ul>
              {topSongs.map(({ title, msPlayed }, idx) => (
                <li key={title}>
                  <span>{idx + 1}. {title}</span>
                  <span>{(msPlayed / 60000).toFixed(1)} min</span>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      {activeTab === 'artist' && selectedArtist && artistStats && (
        <ArtistStatsDisplay artistName={selectedArtist} stats={artistStats} />
      )}

      {activeTab === 'artist' && !selectedArtist && (
        <p>Select an artist from Top 100 Artists list to see their stats.</p>
      )}
    </div>
  );
}

const ArtistStatsDisplay = ({ artistName, stats }) => {
  return (
    <section className="artist-stats" aria-label={`Statistics for artist ${artistName}`}>
      <h2>{artistName} - Statistics</h2>
      <div className="stats-summary" style={{ marginBottom: '16px' }}>
        <div>
          <h4>Total Plays</h4>
          <p>{stats.totalPlays.toLocaleString()}</p>
        </div>
        <div>
          <h4>Different Songs</h4>
          <p>{stats.uniqueSongs.toLocaleString()}</p>
        </div>
        <div>
          <h4>Total Listening Time (minutes)</h4>
          <p>{stats.totalMinutes.toLocaleString()}</p>
        </div>
        <div>
          <h4>% of Total Plays</h4>
          <p>{stats.percentageOfPlays}%</p>
        </div>
        <div>
          <h4>Top Artist Rank</h4>
          <p>{stats.artistRank}</p>
        </div>
      </div>

      <section className="list-section" style={{ maxHeight: '300px' }}>
        <h3>Top 20 Songs by Listening Time</h3>
        <ul>
          {stats.topSongs.map(({ title, msPlayed }, idx) => (
            <li key={title}>
              <span>{idx + 1}. {title}</span>
              <span>{(msPlayed / 60000).toFixed(2)} min</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="chart-container" style={{ marginTop: '32px' }}>
        <h3 className="chart-title">When did you listen most? (Seasons)</h3>
        <SeasonsChart data={stats.seasonsData} />
      </section>
    </section>
  );
};

const TimeOfDayChart = ({ data }) => {
  if (!data) return null;
  const maxVal = Math.max(...data, 1);
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', height: 150, gap: 4 }}>
      {data.map((val, idx) => {
        const barHeight = (val / maxVal) * 140;
        return (
          <div key={idx} title={`${idx}:00 - ${(val / 60000).toFixed(1)} min`} style={{ width: '3%', backgroundColor: '#1DB954', borderRadius: '4px', height: barHeight }} />
        );
      })}
    </div>
  );
};

const SeasonsChart = ({ data }) => {
  if (!data) return null;
  const seasons = ['Winter', 'Spring', 'Summer', 'Fall'];
  const maxVal = Math.max(...seasons.map(s => data[s] || 0), 1);
  return (
    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', height: 150, gap: 8 }}>
      {seasons.map(season => {
        const val = data[season] || 0;
        const barHeight = (val / maxVal) * 140;
        return (
          <div key={season} style={{ flex: 1, textAlign: 'center' }}>
            <div title={`${season}: ${(val / 60000).toFixed(1)} min`}
              style={{ width: 20, margin: '0 auto', backgroundColor: '#1DB954', borderRadius: '6px', height: barHeight }} />
            <div style={{ marginTop: 6, fontSize: '0.9rem', color: '#1DB954' }}>{season}</div>
          </div>
        );
      })}
    </div>
  );
};

export default Stats;

