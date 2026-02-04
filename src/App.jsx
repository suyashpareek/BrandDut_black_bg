import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Services from "./components/Services"
import ValueHighlight from "./components/ValueHighlight"
import Features from "./components/Features"
import CTA from "./components/CTA"
import Footer from "./components/Footer"

export default function App() {
  return (
    <div className="bg-white dark:bg-black text-black dark:text-white scroll-smooth">
      <Navbar />
      <Hero />
      <Services />
      <ValueHighlight />
      <Features />
      <CTA />
      <Footer />
    </div>
  )
}

