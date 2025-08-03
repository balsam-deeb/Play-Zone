const News = () => {
  const newsArticles = [
    {
      id: 1,
      title: "PlayZone Announces New Album Release",
      date: "December 10, 2024",
      category: "Album News",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      excerpt: "The band has announced their highly anticipated third studio album, set to release in March 2025. The album features collaborations with several renowned artists."
    },
    {
      id: 2,
      title: "World Tour 2025: Dates Announced",
      date: "December 8, 2024",
      category: "Tour News",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      excerpt: "PlayZone will embark on their biggest world tour yet, covering 25 countries across 6 continents. Pre-sale tickets will be available next month."
    },
    {
      id: 3,
      title: "Music Video for 'Electric Soul' Released",
      date: "December 5, 2024",
      category: "Video Release",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      excerpt: "The stunning music video for their latest single 'Electric Soul' has been released, featuring breathtaking cinematography and innovative visual effects."
    },
    {
      id: 4,
      title: "Grammy Nomination for Best Alternative Album",
      date: "December 3, 2024",
      category: "Awards",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      excerpt: "PlayZone has been nominated for a Grammy Award in the Best Alternative Album category for their critically acclaimed sophomore album."
    },
    {
      id: 5,
      title: "Behind the Scenes: Recording Process",
      date: "November 28, 2024",
      category: "Behind the Scenes",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      excerpt: "Get an exclusive look at the recording process for their upcoming album, including studio sessions and creative insights from the band members."
    },
    {
      id: 6,
      title: "Collaboration with International Artists",
      date: "November 25, 2024",
      category: "Collaborations",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      excerpt: "PlayZone has announced exciting collaborations with artists from around the world, bringing diverse musical influences to their new album."
    }
  ]

  return (
    <div className="min-h-screen bg-gray-900 text-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-center mb-12">News</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsArticles.map((article) => (
            <article key={article.id} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              <div className="relative">
                <img 
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4 bg-pink-500 text-white px-3 py-1 rounded text-sm font-bold">
                  {article.category}
                </div>
              </div>
              <div className="p-6">
                <div className="text-gray-400 text-sm mb-2">{article.date}</div>
                <h3 className="text-xl font-bold mb-3">{article.title}</h3>
                <p className="text-gray-300 leading-relaxed">{article.excerpt}</p>
                <button className="mt-4 text-pink-500 hover:text-pink-400 font-semibold transition-colors">
                  Read More →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default News 