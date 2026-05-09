import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";

function Landing({ startApp }) {
  return (
    <div className="bg-gradient-to-br from-blue-100 via-white to-purple-200 min-h-screen">
      
      <Navbar />

      <Hero startApp={startApp} />

      <Features />

    </div>
  );
}

export default Landing;