import { useState } from 'react'
import { FaUser, FaCog, FaHeart, FaDownload, FaPlay, FaFilter, FaChartBar, FaMusic, FaCalendar, FaClock, FaStar } from 'react-icons/fa'
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, 
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts'

const MyAccount = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [activeTab, setActiveTab] = useState('profile')
  
  // Enhanced user data
  const user = {
    name: "Alex Johnson",
    email: "alex.johnson@email.com",
    memberSince: "March 2023",
    subscription: "Premium",
    avatar: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    location: "New York, NY",
    bio: "Music enthusiast and playlist curator. Love discovering new artists and creating the perfect vibe for every moment.",
    socialLinks: {
      instagram: "@alexmusic",
      twitter: "@alexjohnson",
      spotify: "alexjohnson"
    }
  }

  // Enhanced user statistics
  const userStats = {
    totalPlays: "2,847",
    totalLikes: "1,234", 
    totalDownloads: "567",
    listeningHours: "1,456",
    favoriteGenre: "Alternative Rock",
    playlistsCreated: 23,
    followers: 156,
    following: 89,
    monthlyMinutes: 2847,
    weeklyMinutes: 456,
    dailyAverage: 68
  }

  // Enhanced listening history with more data
  const listeningHistory = [
    { title: "Electric Soul", artist: "PlayZone", genre: "Alternative Rock", plays: 156, lastPlayed: "2 hours ago", duration: "3:45", album: "Neon Dreams" },
    { title: "Midnight Dreams", artist: "PlayZone", genre: "Electronic", plays: 134, lastPlayed: "1 day ago", duration: "4:12", album: "Digital Waves" },
    { title: "Neon Lights", artist: "PlayZone", genre: "Synthwave", plays: 98, lastPlayed: "3 days ago", duration: "3:28", album: "Retro Future" },
    { title: "Ocean Waves", artist: "Chill Vibes", genre: "Ambient", plays: 87, lastPlayed: "5 days ago", duration: "5:20", album: "Peaceful Moments" },
    { title: "Urban Rhythm", artist: "City Beats", genre: "Hip Hop", plays: 76, lastPlayed: "1 week ago", duration: "3:15", album: "Street Stories" }
  ]

  // Chart data for weekly listening activity
  const weeklyData = [
    { day: 'Mon', hours: 3.2, plays: 45, mood: 'Energetic' },
    { day: 'Tue', hours: 4.1, plays: 58, mood: 'Focused' },
    { day: 'Wed', hours: 2.8, plays: 39, mood: 'Relaxed' },
    { day: 'Thu', hours: 5.3, plays: 72, mood: 'Energetic' },
    { day: 'Fri', hours: 6.7, plays: 89, mood: 'Party' },
    { day: 'Sat', hours: 7.2, plays: 95, mood: 'Chill' },
    { day: 'Sun', hours: 4.5, plays: 62, mood: 'Relaxed' }
  ]

  // Monthly listening trends
  const monthlyData = [
    { month: 'Jan', hours: 120, plays: 450, genres: 8 },
    { month: 'Feb', hours: 135, plays: 520, genres: 9 },
    { month: 'Mar', hours: 142, plays: 580, genres: 10 },
    { month: 'Apr', hours: 128, plays: 490, genres: 8 },
    { month: 'May', hours: 156, plays: 620, genres: 11 },
    { month: 'Jun', hours: 168, plays: 680, genres: 12 },
    { month: 'Jul', hours: 145, plays: 550, genres: 9 },
    { month: 'Aug', hours: 178, plays: 720, genres: 13 },
    { month: 'Sep', hours: 162, plays: 640, genres: 10 },
    { month: 'Oct', hours: 189, plays: 780, genres: 14 },
    { month: 'Nov', hours: 175, plays: 690, genres: 11 },
    { month: 'Dec', hours: 195, plays: 820, genres: 15 }
  ]

  // Genre distribution data for pie chart
  const genreData = [
    { name: 'Alternative Rock', value: 35, color: '#ec4899' },
    { name: 'Electronic', value: 25, color: '#3b82f6' },
    { name: 'Hip Hop', value: 20, color: '#8b5cf6' },
    { name: 'Synthwave', value: 15, color: '#10b981' },
    { name: 'Ambient', value: 5, color: '#f59e0b' }
  ]

  // Artist listening data for radar chart
  const artistData = [
    { subject: 'PlayZone', A: 95, B: 85, fullMark: 100 },
    { subject: 'Electric Dreams', A: 78, B: 72, fullMark: 100 },
    { subject: 'Neon Pulse', A: 82, B: 88, fullMark: 100 },
    { subject: 'Chill Vibes', A: 65, B: 75, fullMark: 100 },
    { subject: 'City Beats', A: 70, B: 68, fullMark: 100 }
  ]

  // Time of day listening patterns
  const timeOfDayData = [
    { hour: '00:00', plays: 12, mood: 'Late Night' },
    { hour: '04:00', plays: 8, mood: 'Early Morning' },
    { hour: '08:00', plays: 45, mood: 'Morning' },
    { hour: '12:00', plays: 78, mood: 'Afternoon' },
    { hour: '16:00', plays: 92, mood: 'Evening' },
    { hour: '20:00', plays: 156, mood: 'Night' }
  ]

  // Mood-based listening data
  const moodData = [
    { mood: 'Energetic', count: 45, color: '#ef4444' },
    { mood: 'Focused', count: 38, color: '#3b82f6' },
    { mood: 'Relaxed', count: 52, color: '#10b981' },
    { mood: 'Party', count: 28, color: '#8b5cf6' },
    { mood: 'Chill', count: 41, color: '#f59e0b' }
  ]

  const filters = [
    { id: 'all', label: 'All Music', icon: FaMusic },
    { id: 'recent', label: 'Recently Played', icon: FaPlay },
    { id: 'liked', label: 'Liked Songs', icon: FaHeart },
    { id: 'downloaded', label: 'Downloads', icon: FaDownload }
  ]

  const COLORS = ['#ec4899', '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444']

  return (
    <div className="min-h-screen bg-gray-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-center mb-12">My Account</h1>
        
        {/* Account Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-gray-800 rounded-lg p-1 flex">
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-6 py-3 rounded-lg transition-colors ${
                activeTab === 'profile'
                  ? 'bg-pink-500 text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              My Profile
            </button>
            <button
              onClick={() => setActiveTab('statistics')}
              className={`px-6 py-3 rounded-lg transition-colors ${
                activeTab === 'statistics'
                  ? 'bg-pink-500 text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              My Statistics
            </button>
          </div>
        </div>

        {/* Profile Content */}
        {activeTab === 'profile' && (
          <>
            {/* Enhanced User Profile */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg p-8 mb-8 border border-gray-600">
              <div className="flex items-center space-x-6">
                <div className="w-24 h-24 rounded-full overflow-hidden">
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold mb-2">{user.name}</h2>
                  <p className="text-gray-300 mb-1">{user.email}</p>
                  <p className="text-gray-400 mb-2">{user.location}</p>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-pink-400">Member since {user.memberSince}</span>
                    <span className="bg-pink-500 px-3 py-1 rounded-full text-xs">{user.subscription}</span>
                  </div>
                </div>
                <button className="bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition-colors">
                  <FaCog className="inline mr-2" />
                  Edit Profile
                </button>
              </div>
              <div className="mt-6">
                <p className="text-gray-300">{user.bio}</p>
              </div>
            </div>

            {/* Quick Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-gray-800 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-pink-400">{userStats.totalPlays}</div>
                <div className="text-gray-400">Total Plays</div>
              </div>
              <div className="bg-gray-800 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-blue-400">{userStats.followers}</div>
                <div className="text-gray-400">Followers</div>
              </div>
              <div className="bg-gray-800 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-green-400">{userStats.playlistsCreated}</div>
                <div className="text-gray-400">Playlists</div>
              </div>
              <div className="bg-gray-800 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-purple-400">{userStats.listeningHours}</div>
                <div className="text-gray-400">Hours Listened</div>
              </div>
            </div>

            {/* Weekly Activity Chart */}
            <div className="bg-gray-800 rounded-lg p-6 mb-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <FaChartBar className="mr-3 text-pink-400" />
                Weekly Listening Activity
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="day" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#ffffff'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="hours" 
                    stroke="#ec4899" 
                    fill="#ec4899" 
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Filters */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <FaFilter className="mr-3 text-pink-400" />
                Filter Your Music
              </h3>
              <div className="flex flex-wrap gap-3">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-4 py-2 rounded-lg transition-colors flex items-center space-x-2 ${
                      activeFilter === filter.id
                        ? 'bg-pink-500 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    <filter.icon size={16} />
                    <span>{filter.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Enhanced Listening History */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <FaPlay className="mr-3 text-pink-400" />
                Recent Listening History
              </h3>
              <div className="space-y-4">
                {listeningHistory.map((track, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-pink-500 rounded-lg flex items-center justify-center">
                        <FaPlay size={16} />
                      </div>
                      <div>
                        <h4 className="font-bold">{track.title}</h4>
                        <p className="text-gray-300 text-sm">{track.artist} • {track.genre} • {track.album}</p>
                        <p className="text-gray-400 text-xs">{track.duration}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-pink-400 font-bold">{track.plays} plays</div>
                      <div className="text-gray-400 text-sm">{track.lastPlayed}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Preferences */}
            <div className="mt-8 bg-gray-800 rounded-lg p-6">
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <FaCog className="mr-3 text-pink-400" />
                Account Preferences
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-bold mb-3 text-pink-300">Music Preferences</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Auto-play next track</span>
                      <div className="w-12 h-6 bg-pink-500 rounded-full relative">
                        <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">High quality streaming</span>
                      <div className="w-12 h-6 bg-pink-500 rounded-full relative">
                        <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-3 text-pink-300">Privacy Settings</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Show listening activity</span>
                      <div className="w-12 h-6 bg-pink-500 rounded-full relative">
                        <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300">Email notifications</span>
                      <div className="w-12 h-6 bg-pink-500 rounded-full relative">
                        <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Statistics Content */}
        {activeTab === 'statistics' && (
          <>
            {/* Statistics Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-gray-800 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-pink-400">{userStats.totalPlays}</div>
                <div className="text-gray-400">Total Plays</div>
              </div>
              <div className="bg-gray-800 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-blue-400">{userStats.totalLikes}</div>
                <div className="text-gray-400">Likes</div>
              </div>
              <div className="bg-gray-800 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-green-400">{userStats.totalDownloads}</div>
                <div className="text-gray-400">Downloads</div>
              </div>
              <div className="bg-gray-800 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-purple-400">{userStats.listeningHours}</div>
                <div className="text-gray-400">Hours Listened</div>
              </div>
            </div>

            {/* Monthly Trends Chart */}
            <div className="bg-gray-800 rounded-lg p-6 mb-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <FaChartBar className="mr-3 text-pink-400" />
                Monthly Listening Trends
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#ffffff'
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="hours" stroke="#ec4899" strokeWidth={3} />
                  <Line type="monotone" dataKey="plays" stroke="#3b82f6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Genre Distribution Pie Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-gray-800 rounded-lg p-6">
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <FaMusic className="mr-3 text-pink-400" />
                  Genre Distribution
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={genreData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {genreData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1f2937', 
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#ffffff'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Artist Radar Chart */}
              <div className="bg-gray-800 rounded-lg p-6">
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <FaStar className="mr-3 text-pink-400" />
                  Top Artists Analysis
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={artistData}>
                    <PolarGrid stroke="#374151" />
                    <PolarAngleAxis dataKey="subject" stroke="#9ca3af" />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#9ca3af" />
                    <Radar name="Listening Time" dataKey="A" stroke="#ec4899" fill="#ec4899" fillOpacity={0.3} />
                    <Radar name="Play Count" dataKey="B" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#1f2937', 
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#ffffff'
                      }}
                    />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Time of Day Listening Pattern */}
            <div className="bg-gray-800 rounded-lg p-6 mb-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <FaClock className="mr-3 text-pink-400" />
                Time of Day Listening Pattern
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={timeOfDayData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="hour" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#ffffff'
                    }}
                  />
                  <Bar dataKey="plays" fill="#ec4899" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Mood-based Listening */}
            <div className="bg-gray-800 rounded-lg p-6 mb-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <FaHeart className="mr-3 text-pink-400" />
                Mood-based Listening
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={moodData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis type="number" stroke="#9ca3af" />
                  <YAxis dataKey="mood" type="category" stroke="#9ca3af" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#ffffff'
                    }}
                  />
                  <Bar dataKey="count" fill="#ec4899" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Detailed Statistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-800 rounded-lg p-6">
                <h4 className="text-lg font-bold mb-4 text-pink-300">Listening Trends</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-300">This Week</span>
                    <span className="text-pink-400 font-bold">24.5 hrs</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">This Month</span>
                    <span className="text-pink-400 font-bold">156.2 hrs</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">This Year</span>
                    <span className="text-pink-400 font-bold">1,456 hrs</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-6">
                <h4 className="text-lg font-bold mb-4 text-pink-300">Top Artists</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-300">PlayZone</span>
                    <span className="text-pink-400 font-bold">847 plays</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Electric Dreams</span>
                    <span className="text-pink-400 font-bold">623 plays</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Neon Pulse</span>
                    <span className="text-pink-400 font-bold">445 plays</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-6">
                <h4 className="text-lg font-bold mb-4 text-pink-300">Activity Summary</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Playlists Created</span>
                    <span className="text-pink-400 font-bold">{userStats.playlistsCreated}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Songs Downloaded</span>
                    <span className="text-pink-400 font-bold">{userStats.totalDownloads}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Songs Liked</span>
                    <span className="text-pink-400 font-bold">{userStats.totalLikes}</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default MyAccount 