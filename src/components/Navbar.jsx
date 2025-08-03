import { Link, useLocation } from 'react-router-dom'
import { IoHeadset } from 'react-icons/io5'

const Navbar = () => {
  const location = useLocation()

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Bio', path: '/bio' },
    { name: 'Albums', path: '/albums' },
    { name: 'Music', path: '/music' },
    { name: 'Events', path: '/events' },
    { name: 'News', path: '/news' },
    { name: 'My Account', path: '/portfolio' }
  ]

  return (
    <nav className="bg-gray-900 text-white w-64 min-h-screen fixed left-0 top-0 flex flex-col border-r border-pink-500">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center space-x-2">
          <IoHeadset className="text-pink-500" size={32} />
          <span className="text-2xl font-bold text-pink-500">PlayZone</span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 py-8">
        <div className="px-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`block px-4 py-3 rounded-lg transition-colors font-bold ${
                location.pathname === link.path
                  ? 'bg-pink-500 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Contact Button */}
      <div className="p-6 border-t border-gray-800">
        <button className="w-full bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
          Get in Touch
        </button>
      </div>
    </nav>
  )
}

export default Navbar 