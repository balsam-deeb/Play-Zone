const Bio = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-center mb-12">
          About <span className="text-pink-500">PlayZone</span>
        </h1>
        
        <div className="space-y-6">
          {/* Our Story Card */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-700 p-6 rounded-lg border border-gray-600 hover:border-pink-500 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
            <h2 className="text-2xl font-bold mb-3 text-pink-400">Our Story</h2>
            <p className="text-gray-300 leading-relaxed">
              PlayZone was conceived as a revolutionary music platform that bridges the gap between artists and listeners. Born from a passion for innovative web development and music technology, our team of dedicated developers created a seamless digital experience that transforms how people discover, share, and enjoy music. What began as a coding project has evolved into a comprehensive music ecosystem that serves millions of users worldwide.
            </p>
          </div>
          
          {/* Our Mission Card */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-700 p-6 rounded-lg border border-gray-600 hover:border-pink-500 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
            <h2 className="text-2xl font-bold mb-3 text-pink-400">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">
              We believe that technology has the power to revolutionize the music industry. Our mission is to create an intuitive, responsive, and visually stunning platform that enhances the music listening experience. Through innovative web development, we strive to build bridges between artists and audiences, making music more accessible, interactive, and engaging than ever before.
            </p>
          </div>
          
          {/* The Team Card */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-700 p-6 rounded-lg border border-gray-600 hover:border-pink-500 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
            <h2 className="text-2xl font-bold mb-4 text-pink-400">The Development Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-gray-700 p-3 rounded-lg hover:bg-gray-600 transition-all duration-300 transform hover:scale-105">
                <h3 className="text-lg font-bold mb-1 text-pink-300">Habib Baddour</h3>
                <p className="text-gray-300 text-sm">Full-Stack Developer</p>
                <p className="text-xs text-gray-400 mt-1">React & Node.js Specialist</p>
              </div>
              <div className="bg-gray-700 p-3 rounded-lg hover:bg-gray-600 transition-all duration-300 transform hover:scale-105">
                <h3 className="text-lg font-bold mb-1 text-pink-300">Balsam Deeb</h3>
                <p className="text-gray-300 text-sm">Frontend Developer</p>
                <p className="text-xs text-gray-400 mt-1">UI/UX & React Expert</p>
              </div>
              <div className="bg-gray-700 p-3 rounded-lg hover:bg-gray-600 transition-all duration-300 transform hover:scale-105">
                <h3 className="text-lg font-bold mb-1 text-pink-300">Zahra Alsous</h3>
                <p className="text-gray-300 text-sm">Backend Developer</p>
                <p className="text-xs text-gray-400 mt-1">API & Database Specialist</p>
              </div>
              <div className="bg-gray-700 p-3 rounded-lg hover:bg-gray-600 transition-all duration-300 transform hover:scale-105">
                <h3 className="text-lg font-bold mb-1 text-pink-300">Aya Kaddoura</h3>
                <p className="text-gray-300 text-sm">UI/UX Designer</p>
                <p className="text-xs text-gray-400 mt-1">Design System & Prototyping</p>
              </div>
              <div className="bg-gray-700 p-3 rounded-lg hover:bg-gray-600 transition-all duration-300 transform hover:scale-105">
                <h3 className="text-lg font-bold mb-1 text-pink-300">Mohammed Alzekh</h3>
                <p className="text-gray-300 text-sm">DevOps Engineer</p>
                <p className="text-xs text-gray-400 mt-1">Deployment & Infrastructure</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Bio 