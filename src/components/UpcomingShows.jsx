import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaTicketAlt, FaPlay } from 'react-icons/fa'

const UpcomingShows = () => {
  const shows = [
    {
      id: 1,
      title: "Summer Music Festival",
      date: "July 15, 2024",
      time: "8:00 PM",
      location: "Los Angeles, CA",
      venue: "Hollywood Bowl",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      price: "$45",
      status: "Selling Fast"
    },
    {
      id: 2,
      title: "Club Tour 2024",
      date: "August 20, 2024",
      time: "10:00 PM",
      location: "Miami, FL",
      venue: "Club Space",
      image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      price: "$35",
      status: "Available"
    },
    {
      id: 3,
      title: "Virtual Concert Experience",
      date: "September 5, 2024",
      time: "9:00 PM",
      location: "Online Event",
      venue: "Live Stream",
      image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      price: "$25",
      status: "Limited Seats"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">Upcoming Shows</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Experience the magic of live music with PlayZone. Get ready for unforgettable performances and electrifying energy.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {shows.map((show, index) => (
            <div 
              key={show.id} 
              className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-4 group"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Image Section */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={show.image}
                  alt={show.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                {/* Status Badge */}
                <div className="absolute top-4 left-4 bg-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                  {show.status}
                </div>
                
                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white px-3 py-1 rounded-lg text-sm font-bold">
                  {show.price}
                </div>
              </div>
              
              {/* Content Section */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3">{show.title}</h3>
                
                {/* Event Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                      <FaCalendarAlt className="text-pink-500" size={14} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Date</p>
                      <p className="font-semibold text-white">{show.date}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                      <FaClock className="text-pink-500" size={14} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Time</p>
                      <p className="font-semibold text-white">{show.time}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                      <FaMapMarkerAlt className="text-pink-500" size={14} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Venue</p>
                      <p className="font-semibold text-white">{show.venue}</p>
                    </div>
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <button 
                    className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 px-4 rounded-xl hover:from-pink-600 hover:to-purple-700 transition-all duration-300 font-bold flex items-center justify-center"
                    onClick={() => alert(`🎫 Purchasing tickets for ${show.title} at ${show.venue}`)}
                  >
                    <FaTicketAlt className="mr-2" size={14} />
                    Get Tickets
                  </button>
                                      <button 
                      className="w-12 h-12 bg-gray-700 rounded-xl hover:bg-gray-600 transition-colors flex items-center justify-center"
                      onClick={() => alert(`🎵 Preview available for ${show.title}`)}
                    >
                      <FaPlay className="text-white" size={14} />
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Call to Action */}
        <div className="text-center">
          <button 
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-pink-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
            onClick={() => alert('🎭 Viewing all upcoming shows and events!')}
          >
            View All Shows
          </button>
        </div>
      </div>
    </section>
  )
}

export default UpcomingShows 