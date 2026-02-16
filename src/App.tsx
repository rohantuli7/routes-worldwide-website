import { Routes, Route } from 'react-router-dom'
import Navigation from '@/components/Navigation'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import Contact from '@/components/sections/Contact'
function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={
          <>
            <Navigation />
            <Hero />
            <About />
            <Projects />
            <Contact />
          </>
        } />
      </Routes>
    </div>
  )
}

export default App
