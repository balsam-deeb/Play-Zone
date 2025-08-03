import { FaPlay, FaThumbsUp, FaShare, FaDownload } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const LatestAlbum = () => {
  const albums = [
    {
      id: 1,
      title: "Midnight Dreams",
      artist: "PlayZone",
      image: "https://images.unsplash.com/photo-1644242833305-18665cc0bf75?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      description: "Our latest album featuring 12 tracks that blend electronic beats with soulful melodies. Experience the perfect fusion of modern production and timeless emotion.",
      track: "Neon Lights - Track 3",
      likes: "127,450",
      shares: "89,230",
      downloads: "156,780"
    },
    {
      id: 2,
      title: "Neon Lights",
      artist: "PlayZone",
      image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      description: "A collection of high-energy tracks perfect for late-night vibes. Each song tells a story of urban life and electronic dreams.",
      track: "Electric Dreams - Track 5",
      likes: "98,340",
      shares: "67,890",
      downloads: "134,560"
    },
    {
      id: 3,
      title: "Echo Chamber",
      artist: "PlayZone",
      image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Experimental sounds that push the boundaries of electronic music. Innovative arrangements that challenge conventional genres.",
      track: "Digital Echo - Track 2",
      likes: "76,890",
      shares: "45,670",
      downloads: "112,340"
    }
  ]

  return (
    <section className="bg-pink-500 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-white text-center mb-12">Latest Albums</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {albums.map((album) => (
            <div 
              key={album.id} 
              className="relative h-96 rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2 bg-cover bg-center"
              style={{ backgroundImage: `url(${album.image})` }}
            >
              {/* Blurred Background */}
              <div className="absolute inset-0 bg-cover bg-center blur-sm scale-110" style={{ backgroundImage: `url(${album.image})` }}></div>

              
              {/* Content */}
              <div className="relative h-full flex flex-col justify-between p-6">
                {/* Top Section */}
                <div className="flex justify-between items-start">
                  <div className="bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    New
                  </div>
                </div>
                
                {/* Bottom Section */}
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-2">{album.title}</h3>
                  <p className="text-pink-300 mb-4 font-bold">{album.artist}</p>
                  <p className="text-gray-200 mb-4 leading-relaxed text-sm line-clamp-3 font-bold">{album.description}</p>
                  
                  {/* Track Player */}
                  <div className="bg-black bg-opacity-30 rounded-lg p-3 mb-4">
                    <div className="flex items-center space-x-3">
                      <button className="bg-pink-500 text-white p-2 rounded-full hover:bg-pink-600 transition-colors">
                        <FaPlay size={12} />
                      </button>
                      <span className="text-white font-bold text-sm">{album.track}</span>
                    </div>
                  </div>

                  {/* Engagement Metrics */}
                  <div className="flex items-center justify-between text-sm text-gray-300">
                    <div className="flex items-center space-x-1">
                      <FaThumbsUp size={12} />
                      <span className="font-bold">{album.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FaShare size={12} />
                      <span className="font-bold">{album.shares}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <FaDownload size={12} />
                      <span className="font-bold">{album.downloads}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* View All Albums Button */}
        <div className="text-center">
          <Link to="/albums" className="inline-block border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-pink-500 transition-colors font-semibold">
            View All Albums
          </Link>
        </div>
      </div>
    </section>
  )
}

export default LatestAlbum 