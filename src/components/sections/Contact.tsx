import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Clock, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'info@routesworldwide.com',
      href: 'mailto:info@routesworldwide.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 (0) 123-456-7890',
      href: 'tel:+910123456790',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Mumbai, India',
      href: '#',
    },
  ]

  return (
    <section
      id="contact"
      ref={ref}
      className="pt-16 md:pt-24 pb-0 bg-cream-50"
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
              <span className="text-rust-700 font-semibold text-sm tracking-wide uppercase">Contact</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Let's{' '}
              <span className="text-rust-600">Connect</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Ready to bring international innovation to your city? Let's discuss strategic partnerships and cutting-edge infrastructure solutions for India.
            </p>
          </motion.div>

          {/* Contact Content */}
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-16">
            {/* Left Column - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="bg-white rounded-3xl p-8 md:p-10 border-2 border-slate-200 shadow-sm">
                <h3 className="font-display text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                  Get in Touch
                </h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Connect with us to explore international tie-ups, discuss project implementation, or learn how we can bring global infrastructure innovations to your region.
                </p>

                <div className="space-y-4">
                  {contactInfo.map((item, index) => {
                    const Icon = item.icon
                    return (
                      <a
                        key={index}
                        href={item.href}
                        className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-all group"
                      >
                        <div className="w-12 h-12 bg-rust-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-rust-100 transition-colors">
                          <Icon className="text-rust-600" size={22} />
                        </div>
                        <div>
                          <div className="text-sm text-slate-500 mb-1 font-medium">
                            {item.label}
                          </div>
                          <div className="text-slate-900 font-semibold group-hover:text-rust-600 transition-colors">
                            {item.value}
                          </div>
                        </div>
                      </a>
                    )
                  })}
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 md:p-10 border-2 border-slate-200 shadow-sm">
                <h4 className="font-display text-xl font-bold text-slate-900 mb-6">
                  Office Hours
                </h4>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-rust-50 rounded-lg">
                      <Clock className="text-rust-600" size={20} />
                    </div>
                    <div>
                      <div className="text-sm text-slate-600 mb-1">Monday - Friday</div>
                      <div className="text-slate-900 font-semibold">9:00 AM - 6:00 PM IST</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-rust-50 rounded-lg">
                      <Building2 className="text-rust-600" size={20} />
                    </div>
                    <div>
                      <div className="text-sm text-slate-600 mb-1">Headquarters</div>
                      <div className="text-slate-900 font-semibold">Mumbai, Maharashtra</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - CTA Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 md:p-12 h-full flex flex-col justify-center border-2 border-slate-700">
                <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                <div className="relative z-10">
                  <h3 className="font-display text-3xl md:text-4xl font-bold mb-6 text-white">
                    Start Your Next Project
                  </h3>
                  <p className="text-slate-300 mb-8 leading-relaxed text-lg">
                    Looking to bring world-class infrastructure to your city? We specialize in securing international tie-ups and implementing proven global innovations across India.
                  </p>
                  <ul className="space-y-4 mb-10">
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-rust-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-rust-400 rounded-full" />
                      </div>
                      <span className="text-slate-200">Strategic international partnerships and tie-ups</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-rust-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-rust-400 rounded-full" />
                      </div>
                      <span className="text-slate-200">Direct access to global technology leaders</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-rust-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-rust-400 rounded-full" />
                      </div>
                      <span className="text-slate-200">End-to-end implementation across India</span>
                    </li>
                  </ul>
                  <Button
                    size="lg"
                    className="bg-rust-600 hover:bg-rust-700 text-white border-0 w-full sm:w-auto px-8 py-6 text-base font-semibold hover:shadow-xl transition-all"
                    onClick={() => window.location.href = 'mailto:info@routesworldwide.com'}
                  >
                    Send Us a Message
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t-2 border-slate-200 mt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-slate-600 text-sm text-center md:text-left">
                © {new Date().getFullYear()} Routes Worldwide. All rights reserved.
              </div>
              <div className="flex gap-6 text-sm">
                <Link
                  to="/privacy-policy"
                  className="text-slate-600 hover:text-rust-600 transition-colors font-medium"
                >
                  Privacy Policy
                </Link>
                <Link
                  to="/terms-of-service"
                  className="text-slate-600 hover:text-rust-600 transition-colors font-medium"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
