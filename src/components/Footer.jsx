import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter, FaSpotify, FaApple, FaEnvelope, FaPhone, FaMapMarkerAlt, FaMusic } from 'react-icons/fa'
import { IoHeadset } from 'react-icons/io5'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white border-t border-pink-500">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* Brand Section */}
          <div className="lg:col-span-5">
            <div className="flex items-center space-x-2 mb-4">
              <IoHeadset className="text-pink-500" size={32} />
              <span className="text-2xl font-bold text-pink-500">PlayZone</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Founded in 2020, PlayZone has been at the forefront of musical innovation, blending electronic beats with soulful melodies. Our mission is to create unforgettable experiences through music that speaks to the heart and moves the soul.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-pink-500 transition-colors">
                <FaFacebook size={28} />
              </a>
              <a href="#" className="text-gray-300 hover:text-pink-500 transition-colors">
                <FaInstagram size={28} />
              </a>
              <a href="#" className="text-gray-300 hover:text-pink-500 transition-colors">
                <FaYoutube size={28} />
              </a>
              <a href="#" className="text-gray-300 hover:text-pink-500 transition-colors">
                <FaTwitter size={28} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:ml-8">
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-pink-500 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/bio" className="text-gray-300 hover:text-pink-500 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/music" className="text-gray-300 hover:text-pink-500 transition-colors">
                  Music
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-gray-300 hover:text-pink-500 transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-gray-300 hover:text-pink-500 transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-gray-300 hover:text-pink-500 transition-colors">
                  Portfolio
                </Link>
              </li>
            </ul>
          </div>

          {/* Music Platforms */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-4">Listen On</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-pink-500 transition-colors flex items-center space-x-2">
                  <FaMusic size={16} />
                  <span>PlayZone</span>
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-pink-500 transition-colors flex items-center space-x-2">
                  <FaApple size={16} />
                  <span>Apple Music</span>
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-pink-500 transition-colors flex items-center space-x-2">
                  <FaYoutube size={16} />
                  <span>YouTube Music</span>
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-pink-500 transition-colors flex items-center space-x-2">
                  <FaTwitter size={16} />
                  <span>SoundCloud</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-xl font-bold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <FaEnvelope className="text-pink-500" size={16} />
                <span className="text-gray-300">info@playzone.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaPhone className="text-pink-500" size={16} />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <FaMapMarkerAlt className="text-pink-500" size={16} />
                <span className="text-gray-300">Los Angeles, CA</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} PlayZone. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-pink-500 text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-500 text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-500 text-sm transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 