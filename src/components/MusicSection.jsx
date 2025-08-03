import { FaPlay, FaHeart, FaShare, FaDownload } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const MusicSection = () => {
  const albums = [
    {
      id: 1,
      title: "Midnight Dreams",
      artist: "PlayZone",
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Our latest album featuring 12 tracks that blend electronic beats with soulful melodies. Experience the perfect fusion of modern production and timeless emotion.",
      tracks: 12,
      duration: "45 min",
      year: "2024"
    },
    {
      id: 2,
      title: "Neon Lights",
      artist: "PlayZone",
      image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      description: "A collection of high-energy tracks perfect for late-night vibes. Each song tells a story of urban life and electronic dreams.",
      tracks: 8,
      duration: "32 min",
      year: "2023"
    },
    {
      id: 3,
      title: "Echo Chamber",
      artist: "PlayZone",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      description: "Experimental sounds that push the boundaries of electronic music. Innovative arrangements that challenge conventional genres.",
      tracks: 15,
      duration: "58 min",
      year: "2022"
    }
  ]

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-white text-center mb-12">Featured Albums</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {albums.map((album, index) => (
            <div
              key={album.id}
              className="relative h-[600px] flex flex-col rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-4 animate-fade-in-up bg-cover bg-center"
              style={{ backgroundImage: `url(${album.image})`, animationDelay: `${index * 200}ms` }}
            >
              {/* Blurred Background */}
              <div className="absolute inset-0 bg-cover bg-center blur-sm scale-110" style={{ backgroundImage: `url(${album.image})` }}></div>
              {/* Content */}
              <div className="relative z-10 flex flex-col flex-1 p-6 h-full">
                {/* Album Info Badge */}
                <div className="absolute top-4 right-4 bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold z-20">
                  {album.year}
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-white mb-2">{album.title}</h3>
                  <p className="text-pink-400 mb-4 font-bold">{album.artist}</p>
                  <p className="text-gray-300 leading-relaxed mb-4 flex-1 font-bold line-clamp-4">{album.description}</p>
                </div>
                {/* Album Stats */}
                <div className="flex justify-between items-center mb-6 text-white text-sm">
                  <span className="font-bold">{album.tracks} tracks</span>
                  <span className="font-bold">{album.duration}</span>
                </div>
                {/* Action Buttons */}
                <div className="flex space-x-3 mt-auto">
                  <button 
                    className="flex-1 bg-pink-500 text-white py-3 px-4 rounded-lg hover:bg-pink-600 transition-colors flex items-center justify-center font-bold"
                    onClick={() => {
                      alert(`🎵 Now playing: ${album.title} by ${album.artist}`);
                    }}
                  >
                    <FaPlay className="mr-2" size={16} />
                    Play
                  </button>
                  <button 
                    className="bg-gray-700 text-white p-3 rounded-lg hover:bg-gray-600 transition-colors"
                    onClick={() => {
                      alert(`❤️ Added ${album.title} to your favorites!`);
                    }}
                  >
                    <FaHeart size={16} />
                  </button>
                  <button 
                    className="bg-gray-700 text-white p-3 rounded-lg hover:bg-gray-600 transition-colors"
                    onClick={() => {
                      alert(`📤 Shared ${album.title} on social media!`);
                    }}
                  >
                    <FaShare size={16} />
                  </button>
                  <button 
                    className="bg-gray-700 text-white p-3 rounded-lg hover:bg-gray-600 transition-colors"
                    onClick={() => {
                      alert(`⬇️ Downloading ${album.title}...`);
                    }}
                  >
                    <FaDownload size={16} />
                  </button>
                </div>
                {/* Play Button Overlay (centered, on hover) */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 z-20">
                  <button className="bg-pink-500 text-white p-4 rounded-full hover:bg-pink-600 transition-colors animate-pulse">
                    <FaPlay size={24} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center">
          <Link to="/albums" className="inline-block border-2 border-pink-500 text-pink-500 px-8 py-3 rounded-lg hover:bg-pink-500 hover:text-gray-900 transition-colors font-semibold">
            View All Albums
          </Link>
        </div>
      </div>
    </section>
  )
}

export default MusicSection 