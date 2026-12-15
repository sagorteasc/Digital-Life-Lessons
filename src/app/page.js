import Navbar from "../layouts/navbar";
import Featured from "./(main)/components/featured";
import Hero from "./(main)/components/hero";

export default function Home() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Featured/>
    </div>
  );
}
