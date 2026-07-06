import StatusBar from "./components/StatusBar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Focus from "./components/Focus";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-bg font-body text-text">
      <StatusBar />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Focus />
      <Contact />
      <Footer />
    </div>
  );
}
