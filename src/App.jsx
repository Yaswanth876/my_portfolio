import useReveal from './useReveal'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import GitHub from './components/GitHub'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
function App() {
  const main = useReveal()
  return (
    <div className="site-shell min-h-screen">
      <Navbar />
      <main ref={main} className="pt-20">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <GitHub />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
export default App
