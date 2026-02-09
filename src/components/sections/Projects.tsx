import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Sun, Music } from 'lucide-react'
import ProjectCard from '@/components/ProjectCard'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const projects = [
    {
      title: "Solar Powered Smart Bench",
      subtitle: "India's First Solar-Powered Smart Bench",
      description: "A revolutionary urban furniture solution that combines sustainable solar energy with cutting-edge technology. This smart bench represents the future of public infrastructure, offering convenience and connectivity while being completely environmentally friendly.",
      features: [
        "100% Solar Powered - Completely off-grid with advanced photovoltaic panels",
        "Free Wi-Fi Hotspot - High-speed internet access for the public",
        "Wireless Charging Stations - Qi-compatible wireless charging pads for smartphones",
        "USB Charging Ports - Multiple USB ports for wired device charging",
        "Integrated Cooling Fans - Heat dissipation system for comfortable seating",
        "Weather Resistant Design - Durable construction for all climate conditions",
        "IoT Enabled - Smart monitoring and data collection capabilities",
        "LED Ambient Lighting - Energy-efficient lighting for nighttime use",
      ],
      icon: <Sun className="text-white" size={32} />,
      gradient: "bg-gradient-to-br from-amber-500 to-orange-600",
      highlights: [
        "India's pioneering solar-powered public infrastructure solution",
        "Completely off-grid operation with sustainable energy generation",
        "Integrates cutting-edge IoT technology for smart city applications",
        "Provides essential connectivity services to thousands of daily users"
      ]
    },
    {
      title: "Musical Road",
      subtitle: "Mumbai Coastal Road - Hungarian Innovation",
      description: "An innovative road infrastructure project that transforms the driving experience into a musical journey. Inspired by Hungarian technology, this is a pioneering implementation in India that creates melody through vehicle movement, combining engineering excellence with artistic expression.",
      features: [
        "Hungarian Technology Adaptation - First implementation in India",
        "Acoustic Road Surface - Specially designed grooves create musical notes",
        "Vehicle Speed Optimized - Melody plays perfectly at recommended speed",
        "Tourist Attraction - Unique experience drawing visitors worldwide",
        "Traffic Calming Effect - Encourages safe, consistent driving speeds",
        "Low Maintenance Design - Durable construction requiring minimal upkeep",
        "Environmental Integration - Harmonizes infrastructure with natural surroundings",
        "Cultural Innovation - Blends engineering with artistic expression",
      ],
      icon: <Music className="text-white" size={32} />,
      gradient: "bg-gradient-to-br from-purple-600 to-pink-600",
      highlights: [
        "First-of-its-kind musical road implementation in India",
        "Advanced Hungarian acoustic engineering technology adaptation",
        "Transforms daily commute into a unique cultural experience",
        "Serves as a major tourist attraction while enhancing road safety"
      ]
    },
  ]

  return (
    <section
      id="projects"
      ref={ref}
      className="pt-16 md:pt-24 pb-12 md:pb-16 bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 md:mb-20"
          >
            <div className="inline-block mb-4 px-4 py-2 bg-rust-500/10 rounded-full">
              <span className="text-rust-700 font-semibold text-sm tracking-wide uppercase">Our Work</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Featured{' '}
              <span className="text-rust-600">Projects</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Discover our groundbreaking international projects that are transforming infrastructure and improving lives across the globe
            </p>
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-16"
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-center bg-gradient-to-br from-slate-50 to-terra-50 rounded-3xl p-8 md:p-12 border-2 border-slate-200"
          >
            <h3 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              Want to Learn More About Our Projects?
            </h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto text-sm md:text-base">
              Interested in exploring collaboration opportunities or discussing how we can bring innovative infrastructure to your region?
            </p>
            <button
              type="button"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-6 md:px-8 py-3 md:py-4 bg-rust-600 hover:bg-rust-700 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:scale-105"
            >
              Get in Touch
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Projects
