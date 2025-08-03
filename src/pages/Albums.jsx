import { FaPlay, FaHeart, FaDownload, FaShare, FaClock, FaUsers } from 'react-icons/fa'

const Albums = () => {
  const albums = [
    {
      id: 1,
      title: "Echoes of Tomorrow",
      artist: "PlayZone",
      year: "2024",
      genre: "Alternative Rock",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      tracks: 12,
      duration: "48:32",
      plays: "2.4M",
      likes: "156K",
      downloads: "89K",
      description: "A groundbreaking album that explores the boundaries between electronic and rock music, featuring innovative soundscapes and powerful lyrics."
    },
    {
      id: 2,
      title: "Digital Dreams",
      artist: "PlayZone",
      year: "2023",
      genre: "Electronic",
      image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      tracks: 10,
      duration: "42:15",
      plays: "1.8M",
      likes: "124K",
      downloads: "67K",
      description: "An electronic masterpiece that combines ambient sounds with dance beats, creating an immersive listening experience."
    },
    {
      id: 3,
      title: "Urban Symphony",
      artist: "PlayZone",
      year: "2023",
      genre: "Hip Hop",
      image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      tracks: 14,
      duration: "52:08",
      plays: "3.1M",
      likes: "198K",
      downloads: "112K",
      description: "A powerful hip-hop album that tells stories of urban life, featuring collaborations with top artists and producers."
    },
    {
      id: 4,
      title: "Neon Lights",
      artist: "PlayZone",
      year: "2022",
      genre: "Synthwave",
      image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      tracks: 8,
      duration: "38:45",
      plays: "1.2M",
      likes: "87K",
      downloads: "45K",
      description: "A retro-futuristic journey through neon-lit cityscapes, blending 80s nostalgia with modern production techniques."
    },
    {
      id: 5,
      title: "Acoustic Sessions",
      artist: "PlayZone",
      year: "2022",
      genre: "Acoustic",
      image: "https://images.unsplash.com/photo-1514320291840-2e0a8bf2a9ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      tracks: 6,
      duration: "28:12",
      plays: "956K",
      likes: "73K",
      downloads: "38K",
      description: "Intimate acoustic performances that showcase raw emotion and stripped-down arrangements of our most popular songs."
    },
    {
      id: 6,
      title: "Midnight Grooves",
      artist: "PlayZone",
      year: "2021",
      genre: "Jazz Fusion",
      image: "https://images.unsplash.com/photo-1599458254908-edac30d93f6a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      tracks: 11,
      duration: "45:30",
      plays: "789K",
      likes: "62K",
      downloads: "29K",
      description: "A sophisticated blend of jazz and electronic elements, perfect for late-night listening and relaxation."
    }
  ]

  const userStats = {
    totalPlays: "10.2M",
    totalLikes: "700K",
    totalDownloads: "380K",
    favoriteGenre: "Alternative Rock",
    listeningTime: "2,456 hours",
    albumsCollected: 24
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Albums</h1>
          <p className="text-xl text-gray-300">Discover and explore your favorite music collections</p>
        </div>

        {/* User Stats */}
        <div className="bg-gray-800 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6">Your Music Journey</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-500">{userStats.totalPlays}</div>
              <div className="text-gray-400 text-sm">Total Plays</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-500">{userStats.totalLikes}</div>
              <div className="text-gray-400 text-sm">Likes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-500">{userStats.totalDownloads}</div>
              <div className="text-gray-400 text-sm">Downloads</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-500">{userStats.listeningTime}</div>
              <div className="text-gray-400 text-sm">Listening Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-500">{userStats.albumsCollected}</div>
              <div className="text-gray-400 text-sm">Albums</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-pink-500">{userStats.favoriteGenre}</div>
              <div className="text-gray-400 text-sm">Favorite Genre</div>
            </div>
          </div>
        </div>

        {/* Albums Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {albums.map((album) => (
            <div key={album.id} className="bg-gray-800 rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <img 
                  src={album.image}
                  alt={album.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-pink-500 text-white p-4 rounded-full hover:bg-pink-600 transition-colors">
                    <FaPlay size={20} />
                  </button>
                </div>
                <div className="absolute top-4 right-4 bg-pink-500 text-white px-2 py-1 rounded text-sm font-bold">
                  {album.year}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{album.title}</h3>
                <p className="text-pink-500 font-semibold mb-2">{album.artist}</p>
                <p className="text-gray-400 text-sm mb-4">{album.genre}</p>
                
                <div className="flex items-center space-x-4 text-sm text-gray-400 mb-4">
                  <span className="flex items-center space-x-1">
                    <FaClock size={12} />
                    <span>{album.tracks} tracks</span>
                  </span>
                  <span>{album.duration}</span>
                </div>
                
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {album.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex space-x-3">
                    <button className="text-gray-400 hover:text-pink-500 transition-colors">
                      <FaHeart size={16} />
                    </button>
                    <button className="text-gray-400 hover:text-pink-500 transition-colors">
                      <FaDownload size={16} />
                    </button>
                    <button className="text-gray-400 hover:text-pink-500 transition-colors">
                      <FaShare size={16} />
                    </button>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-400">Plays</div>
                    <div className="font-bold text-pink-500">{album.plays}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Albums 