import { motion } from 'framer-motion'
import { ArrowRight, Route } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Hero = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-cream-50 via-white to-terra-50"
    >
      {/* Grid pattern background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      {/* Animated accent elements */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-rust-400/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-terra-600/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center gap-2 bg-rust-500/10 border border-rust-500/20 text-rust-700 px-5 py-2.5 rounded-full text-sm font-medium backdrop-blur-sm">
              <Route size={16} />
              <span>Bringing Global Innovation to India</span>
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-center mb-8 leading-[1.1] px-4"
          >
            <span className="text-slate-900">Building the</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rust-600 via-rust-500 to-terra-700">
              Future of Routes
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-slate-600 mb-12 max-w-3xl mx-auto text-center leading-relaxed px-4"
          >
            Forging strategic international partnerships to bring world-class infrastructure innovations to India. We connect global technology leaders with Indian implementation, transforming cities and communities nationwide.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4"
          >
            <Button
              size="lg"
              onClick={scrollToProjects}
              className="group text-base bg-rust-600 hover:bg-rust-700 text-white px-6 sm:px-8 py-5 sm:py-6 h-auto w-full sm:w-auto transition-all hover:shadow-xl"
            >
              Explore Our Projects
              <ArrowRight
                size={20}
                className="ml-2 group-hover:translate-x-1 transition-transform"
              />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() =>
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="text-base border-2 border-slate-300 text-slate-700 hover:bg-slate-100 hover:border-slate-400 px-6 sm:px-8 py-5 sm:py-6 h-auto w-full sm:w-auto"
            >
              Learn More
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:block"
      >
        <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-rust-500 rounded-full mt-2 animate-bounce" />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
