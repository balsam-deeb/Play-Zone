import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Bio from './pages/Bio'
import Albums from './pages/Albums'
import Music from './pages/Music'
import Events from './pages/Events'
import News from './pages/News'
import MyAccount from './pages/MyAccount'
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 flex">
        <Navbar />
        <div className="flex-1 ml-64 flex flex-col">
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/bio" element={<Bio />} />
              <Route path="/albums" element={<Albums />} />
              <Route path="/music" element={<Music />} />
              <Route path="/events" element={<Events />} />
              <Route path="/news" element={<News />} />
              <Route path="/portfolio" element={<MyAccount />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  )
}

export default App
