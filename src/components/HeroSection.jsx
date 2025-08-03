import { useState, useEffect } from 'react'

const HeroSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const backgroundImages = [
    {
      url: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      alt: "Guitar player on stage"
    },
    {
      url: "https://plus.unsplash.com/premium_photo-1680764500197-7de58b7974bd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHNpbmdlcnxlbnwwfHwwfHx8MA%3D%3D", 
      alt: "Microphone and recording studio"
    },
    {
      url: "https://images.unsplash.com/photo-1653579656823-307797687591?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG11c2ljJTIwYWxidW1zfGVufDB8fDB8fHww",
      alt: "DJ mixing console"
    },
    {
      url: "https://images.unsplash.com/photo-1584521347968-ebb12c65f9bd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Concert crowd and stage lights"
    },
    {
      url: "https://images.unsplash.com/photo-1599458254908-edac30d93f6a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Piano keys and musical notes"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      )
    }, 5000) // Change image every 5 seconds

    return () => clearInterval(interval)
  }, [backgroundImages.length])

  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background Images */}
      {backgroundImages.map((image, index) => (
        <div 
          key={index}
          className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url('${image.url}')`,
            filter: "brightness(0.3)"
          }}
        />
      ))}
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-white">
        <div className="max-w-2xl">
          <h1 className="text-6xl font-bold mb-6">
            Welcome to <span className="text-pink-500">PlayZone</span>
          </h1>
          <p className="text-xl mb-8 text-gray-200 leading-relaxed">
            Experience the ultimate music platform where creativity meets innovation. Discover new sounds, connect with artists, and immerse yourself in the world of music. From live performances to studio sessions, PlayZone brings you closer to the rhythm of life.
          </p>
          <div className="flex space-x-4">
            <button className="border-2 border-white text-white px-8 py-3 rounded hover:bg-white hover:text-gray-900 transition-colors">
              Explore Music
            </button>
            <button className="bg-pink-500 text-white px-8 py-3 rounded hover:bg-pink-600 transition-colors">
              Latest Releases
            </button>
          </div>
        </div>
      </div>

      {/* Image Indicator Dots */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {backgroundImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentImageIndex 
                ? 'bg-pink-500' 
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroSection 