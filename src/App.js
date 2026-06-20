import "./App.css";
import Navbar from "./components/Navbar";

import Background from "./components/Background";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Leadership from "./components/Leadership";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Background />
  <Navbar />

  <main className="app">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Leadership />
        <Experience />
        <Contact />
      </main>
    </>
  );
}

export default App;