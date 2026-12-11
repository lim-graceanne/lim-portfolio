import Navbar from './components/Navbar'
import Hero from './components/Hero'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {/* Temporary sections so you can scroll and test the navbar */}
        <section id="about" className="min-h-svh bg-neutral p-24">About</section>
        <section id="projects" className="min-h-svh p-24">Projects</section>
        <section id="contact" className="min-h-svh bg-neutral p-24">Contact</section>
      </main>
    </>
  )
}