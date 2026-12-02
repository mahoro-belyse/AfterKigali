import usePageTitle from '../hooks/usePageTitle.js'
import HeroSlideshow from '../components/HeroSlideshow.jsx'
import SearchBar from '../components/SearchBar.jsx'
import Welcome from '../components/Welcome.jsx'
import ActivityStrip from '../components/ActivityStrip.jsx'
import FeaturedClubs from '../components/FeaturedClubs.jsx'

export default function Home() {
 usePageTitle('AfterClass Kigali | Find after-school clubs', 'Find after-school clubs in Kigali. Search by activity, age, day, area, and monthly price, then build a weekly plan.')

  return (
    <>
      <div className="-mt-28">
  <HeroSlideshow />
</div>
     
      <div className="relative z-10 -mt-10 px-4">
        <SearchBar />
      </div>
      <Welcome />
      <ActivityStrip />
      <FeaturedClubs />
    </>
  )
}
