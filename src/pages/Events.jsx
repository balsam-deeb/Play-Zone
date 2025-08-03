const Events = () => {
  const events = [
    {
      id: 1,
      title: "DJ Night Party",
      date: "December 15, 2024",
      time: "9:00 PM",
      location: "The Grand Hall, Downtown",
      price: "$25",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      description: "Join us for an electrifying night of music and dance. Featuring the best DJs and live performances."
    },
    {
      id: 2,
      title: "The Mission",
      date: "December 22, 2024",
      time: "8:00 PM",
      location: "Mission Theater",
      price: "$35",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      description: "An intimate acoustic evening featuring our latest album performed live in a historic venue."
    },
    {
      id: 3,
      title: "Planet Ibiza",
      date: "January 5, 2025",
      time: "10:00 PM",
      location: "Club Ibiza",
      price: "$40",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      description: "Experience the ultimate electronic music festival with international DJs and spectacular light shows."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-center mb-12">Events</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event.id} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative">
                <img 
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-pink-500 text-white px-3 py-1 rounded font-bold">
                  {event.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
                <div className="space-y-2 text-gray-300 mb-4">
                  <p className="flex items-center">
                    <span className="font-semibold text-pink-500 mr-2">Date:</span>
                    {event.date}
                  </p>
                  <p className="flex items-center">
                    <span className="font-semibold text-pink-500 mr-2">Time:</span>
                    {event.time}
                  </p>
                  <p className="flex items-center">
                    <span className="font-semibold text-pink-500 mr-2">Location:</span>
                    {event.location}
                  </p>
                </div>
                <p className="text-gray-300 mb-6">{event.description}</p>
                <button className="w-full bg-pink-500 text-white py-3 rounded-lg hover:bg-pink-600 transition-colors">
                  Get Tickets
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Events 