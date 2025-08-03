import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaTicketAlt } from 'react-icons/fa'

const EventList = () => {
  const events = [
    {
      id: 1,
      title: "Summer Music Festival",
      date: "July 15, 2024",
      location: "Los Angeles, CA",
      image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      day: "JUL 15",
      time: "8:00 PM",
      price: "$45"
    },
    {
      id: 2,
      title: "Club Tour 2024",
      date: "August 20, 2024",
      location: "Miami, FL",
      image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      day: "AUG 20",
      time: "10:00 PM",
      price: "$35"
    },
    {
      id: 3,
      title: "Virtual Concert Experience",
      date: "September 5, 2024",
      location: "Online Event",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      day: "SEP 5",
      time: "9:00 PM",
      price: "$25"
    }
  ]

  return (
    <section className="bg-pink-500 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-white text-center mb-12">Upcoming Events</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event.id} className="relative h-80 rounded-xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2 group">
              {/* Background Image */}
              <img 
                src={event.image}
                alt={event.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              
              {/* Content */}
              <div className="relative h-full flex flex-col justify-between p-6">
                {/* Top Section */}
                <div className="flex justify-between items-start">
                  <div className="bg-pink-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                    {event.day}
                  </div>
                  <div className="bg-black bg-opacity-75 text-white px-3 py-1 rounded-lg text-sm">
                    {event.price}
                  </div>
                </div>
                
                {/* Bottom Section */}
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-4">{event.title}</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <FaCalendarAlt className="text-pink-400 mr-3" size={16} />
                      <span className="text-gray-200">{event.date}</span>
                    </div>
                    <div className="flex items-center">
                      <FaMapMarkerAlt className="text-pink-400 mr-3" size={16} />
                      <span className="text-gray-200">{event.location}</span>
                    </div>
                    <div className="flex items-center">
                      <FaClock className="text-pink-400 mr-3" size={16} />
                      <span className="text-gray-200">{event.time}</span>
                    </div>
                  </div>
                  <button className="mt-6 w-full bg-pink-500 text-white py-3 rounded-lg font-semibold hover:bg-pink-600 transition-colors flex items-center justify-center">
                    <FaTicketAlt className="mr-2" size={16} />
                    Get Tickets
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EventList 