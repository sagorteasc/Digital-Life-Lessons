import Navbar from "../layouts/navbar";
import Featured from "./(main)/components/featured";
import Hero from "./(main)/components/hero";
import TopContributors from "./(main)/components/topContributors";
import WhyMatters from "./(main)/components/whyMatters";

export default function Home() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Featured/>
      <WhyMatters/>
      <TopContributors/>
    </div>
  );
}
