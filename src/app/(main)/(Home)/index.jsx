import Favorites from "./favorites"
import Featured from "./featured"
import Hero from "./hero"
import TopContributors from "./topContributors"
import WhyMatters from "./whyMatters"

const Homepage = () => {
  return (
    <div>
        <Hero/>
        <Featured/>
        <WhyMatters/>
        <TopContributors/>
        <Favorites/>
    </div>
  )
}

export default Homepage