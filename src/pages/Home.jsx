import HeroSection from '../components/HeroSection'
import LatestAlbum from '../components/LatestAlbum'
import AboutSection from '../components/AboutSection'
import EventList from '../components/EventList'
import MusicSection from '../components/MusicSection'
import UpcomingShows from '../components/UpcomingShows'

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-900">
      <HeroSection />
      <LatestAlbum />
      <AboutSection />
      <EventList />
      <MusicSection />
      <UpcomingShows />
    </div>
  )
}

export default Home 