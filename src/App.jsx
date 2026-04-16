import { useState } from "react";
import About from "./components/About.jsx";
import Capabilities from "./components/Capabilities.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Nav from "./components/Nav.jsx";
import Projects from "./components/Projects.jsx";
import Timeline from "./components/Timeline.jsx";

export default function App() {
  const [techMode, setTechMode] = useState(false);

  return (
    <div className="page-bg min-h-screen selection:bg-primary selection:text-[#004346]">
      <Nav techMode={techMode} setTechMode={setTechMode} />
      <main>
        <Hero techMode={techMode} />
        <About techMode={techMode} />
        <Projects techMode={techMode} />
        <Capabilities />
        <Timeline techMode={techMode} />
      </main>
      <Footer />
    </div>
  );
}
