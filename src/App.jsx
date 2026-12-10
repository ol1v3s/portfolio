import Sidebar from "./components/Sidebar";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import useScrollSpy from "./hooks/useScrollSpy";

export default function App() {
  const activeSection = useScrollSpy();

  return (
    <div id="top" className="page">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Sidebar activeSection={activeSection} />
      <main id="main-content" className="content">
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
