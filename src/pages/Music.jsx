import { FaPlay, FaPause, FaHeart, FaDownload } from 'react-icons/fa'

const Music = () => {
  const tracks = [
    {
      id: 1,
      title: "Midnight Dreams",
      artist: "PlayZone",
      duration: "3:45",
      album: "Echoes of Tomorrow",
      isPlaying: false
    },
    {
      id: 2,
      title: "Electric Soul",
      artist: "PlayZone",
      duration: "4:12",
      album: "Echoes of Tomorrow",
      isPlaying: true
    },
    {
      id: 3,
      title: "Neon Lights",
      artist: "PlayZone",
      duration: "3:58",
      album: "Echoes of Tomorrow",
      isPlaying: false
    },
    {
      id: 4,
      title: "Digital Rain",
      artist: "PlayZone",
      duration: "5:23",
      album: "Echoes of Tomorrow",
      isPlaying: false
    },
    {
      id: 5,
      title: "Urban Symphony",
      artist: "PlayZone",
      duration: "4:07",
      album: "Echoes of Tomorrow",
      isPlaying: false
    }
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-center mb-12">Music</h1>
        
        {/* Music Player */}
        <div className="bg-gray-800 rounded-lg p-8 mb-12">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 bg-pink-500 rounded-lg flex items-center justify-center">
              <FaPlay size={32} />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">Electric Soul</h2>
              <p className="text-gray-300 mb-4">PlayZone • Echoes of Tomorrow</p>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-pink-500 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
              <div className="flex justify-between text-sm text-gray-400 mt-2">
                <span>2:01</span>
                <span>4:12</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Track List */}
        <div className="bg-gray-800 rounded-lg overflow-hidden">
          <div className="p-6 border-b border-gray-700">
            <h3 className="text-xl font-bold">All Tracks</h3>
          </div>
          <div>
            {tracks.map((track) => (
              <div key={track.id} className="flex items-center p-6 border-b border-gray-700 hover:bg-gray-700 transition-colors">
                <button className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center mr-4 hover:bg-pink-600 transition-colors">
                  {track.isPlaying ? <FaPause size={16} /> : <FaPlay size={16} />}
                </button>
                <div className="flex-1">
                  <h4 className="font-bold">{track.title}</h4>
                  <p className="text-gray-300 text-sm">{track.artist} • {track.album}</p>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-gray-400">{track.duration}</span>
                  <button className="text-gray-400 hover:text-pink-500 transition-colors">
                    <FaHeart size={16} />
                  </button>
                  <button className="text-gray-400 hover:text-pink-500 transition-colors">
                    <FaDownload size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Music 