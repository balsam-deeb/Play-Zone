import { FaMusic } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const AboutSection = () => {
  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-white">
            <h2 className="text-4xl font-bold mb-6">A Few Words About <span className="text-pink-500">PlayZone</span></h2>
            <div className="space-y-4 text-gray-300 leading-relaxed font-semibold">
              <p>
                Founded in 2020, PlayZone emerged from a passion for creating music that transcends boundaries and connects people from all walks of life. Our journey began in a small studio in Los Angeles, where we discovered the perfect blend of electronic beats and soulful melodies.
              </p>
              <p>
                Today, we've grown into a dynamic musical collective that pushes the boundaries of contemporary music. Our sound is characterized by innovative electronic arrangements, deep bass lines, and emotionally resonant vocals that create unforgettable listening experiences.
              </p>
            </div>
            <Link to="/bio" className="mt-8 border-2 border-white text-white px-8 py-3 rounded hover:bg-white hover:text-gray-900 transition-colors inline-block font-bold">
              More About PlayZone
            </Link>
          </div>

          {/* Image with Musical Notes */}
          <div className="relative">
            <div className="relative w-96 h-96 mx-auto">
              {/* Main Circular Image */}
              <div className="w-full h-full rounded-full overflow-hidden bg-gray-300">
                <img 
                  src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                  alt="Artist"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Musical Notes Overlay */}
              <div className="absolute inset-0 pointer-events-none">
                <FaMusic className="absolute top-4 right-4 text-pink-500 animate-bounce" size={24} />
                <FaMusic className="absolute top-12 left-8 text-white opacity-60 animate-pulse" size={20} />
                <FaMusic className="absolute bottom-16 right-8 text-white opacity-60 animate-ping" size={18} />
                <Link to="/bio" className="absolute bottom-8 left-16 text-white opacity-60 hover:opacity-100 transition-opacity cursor-pointer animate-bounce">
                  <FaMusic size={16} />
                </Link>
                
                {/* Additional Icons */}
                <FaMusic className="absolute top-20 right-12 text-pink-400 opacity-40 animate-pulse" size={14} />
                <FaMusic className="absolute top-32 left-4 text-white opacity-30 animate-bounce" size={12} />
                <FaMusic className="absolute top-8 left-20 text-pink-300 opacity-50 animate-ping" size={16} />
                <FaMusic className="absolute bottom-24 left-4 text-white opacity-35 animate-pulse" size={14} />
                <FaMusic className="absolute bottom-32 right-4 text-pink-400 opacity-45 animate-bounce" size={12} />
                <FaMusic className="absolute top-40 right-6 text-white opacity-25 animate-ping" size={10} />
                <FaMusic className="absolute bottom-8 right-20 text-pink-300 opacity-40 animate-pulse" size={14} />
                <FaMusic className="absolute top-16 right-20 text-white opacity-30 animate-bounce" size={12} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection 