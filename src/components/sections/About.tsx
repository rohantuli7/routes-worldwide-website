import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Shield, Lightbulb, Leaf, Handshake, Target, TrendingUp, Globe2, Award } from 'lucide-react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const principles = [
    {
      icon: Shield,
      title: 'Excellence',
      description: 'Unwavering commitment to quality and precision in every project we undertake.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Constantly seeking breakthrough technologies and creative solutions for infrastructure challenges.',
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'Building environmentally responsible infrastructure for a greener, more sustainable future.',
    },
    {
      icon: Handshake,
      title: 'Collaboration',
      description: 'Fostering strong partnerships with global leaders to deliver world-class results.',
    },
  ]

  const objectives = [
    {
      icon: Target,
      title: 'Secure Global Tie-ups',
      description: 'Forge strategic partnerships with international technology leaders and innovators.',
    },
    {
      icon: TrendingUp,
      title: 'Bring Innovation to India',
      description: 'Identify and implement cutting-edge infrastructure solutions across Indian cities.',
    },
    {
      icon: Globe2,
      title: 'Bridge International & Local',
      description: 'Connect world-class global expertise with Indian execution capabilities.',
    },
    {
      icon: Award,
      title: 'Deliver Excellence',
      description: 'Set new standards for quality and reliability in every project we implement.',
    },
  ]

  return (
    <section
      id="about"
      ref={ref}
      className="pt-16 md:pt-24 pb-12 md:pb-16 bg-cream-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-block mb-4 px-4 py-2 bg-rust-500/10 rounded-full">
              <span className="text-rust-700 font-semibold text-sm tracking-wide uppercase">About Us</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Global Partnerships,{' '}
              <span className="text-rust-600">Indian Excellence</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Routes Worldwide bridges international innovation with Indian implementation, forging strategic tie-ups with global technology leaders to transform infrastructure across India.
            </p>
          </motion.div>

          {/* Core Principles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <h3 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-8 text-center">
              Our Core Principles
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {principles.map((principle, index) => {
                const Icon = principle.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="bg-white p-6 rounded-2xl border-2 border-slate-200 hover:border-rust-400 transition-all hover:shadow-xl group"
                  >
                    <div className="flex justify-center mb-4">
                      <div className="p-3 bg-rust-50 rounded-xl group-hover:bg-rust-100 transition-colors">
                        <Icon className="text-rust-600" size={28} />
                      </div>
                    </div>
                    <h4 className="font-display text-lg font-bold text-slate-900 mb-2 text-center">
                      {principle.title}
                    </h4>
                    <p className="text-sm text-slate-600 text-center leading-relaxed">
                      {principle.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Strategic Objectives */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-20"
          >
            <h3 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-8 text-center">
              Strategic Objectives
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {objectives.map((objective, index) => {
                const Icon = objective.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    className="bg-gradient-to-br from-rust-50 to-terra-50 p-6 rounded-2xl border-2 border-rust-200 hover:border-rust-400 transition-all hover:shadow-xl group"
                  >
                    <div className="flex justify-center mb-4">
                      <div className="p-3 bg-white rounded-xl group-hover:shadow-md transition-all">
                        <Icon className="text-rust-600" size={28} />
                      </div>
                    </div>
                    <h4 className="font-display text-lg font-bold text-slate-900 mb-2 text-center">
                      {objective.title}
                    </h4>
                    <p className="text-sm text-slate-700 text-center leading-relaxed">
                      {objective.description}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Mission Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="bg-white rounded-3xl p-8 md:p-12 border-2 border-slate-200 mb-20"
          >
            <h3 className="font-display text-3xl md:text-4xl font-bold text-slate-900 mb-6 text-center">
              Our Mission
            </h3>
            <div className="max-w-4xl mx-auto space-y-4 text-slate-600 leading-relaxed text-lg">
              <p>
                Routes Worldwide specializes in bringing world-class infrastructure innovations to India through strategic international partnerships. We identify breakthrough technologies from global leaders and create tie-ups to implement them across Indian cities and communities.
              </p>
              <p>
                Our unique expertise lies in bridging international innovation with local implementation. We scout cutting-edge infrastructure concepts worldwide, forge partnerships with their creators, and adapt these solutions for successful deployment throughout India.
              </p>
              <p>
                From Hungary's musical road technology to advanced solar-powered smart infrastructure, we're committed to transforming India's urban landscape by bringing the world's best innovations home.
              </p>
            </div>
          </motion.div>

          {/* Bottom CTA Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 md:p-12 text-center"
          >
            <div className="absolute inset-0 bg-grid-pattern opacity-10" />
            <div className="relative z-10">
              <h3 className="font-display text-3xl md:text-4xl font-bold text-cream-100 mb-4">
                Ready to Transform Infrastructure?
              </h3>
              <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
                Partner with Routes Worldwide to bring world-class innovation to your next project.
              </p>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 px-8 py-4 bg-rust-600 hover:bg-rust-700 text-white font-semibold rounded-xl transition-all hover:scale-105"
              >
                Start a Conversation
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
