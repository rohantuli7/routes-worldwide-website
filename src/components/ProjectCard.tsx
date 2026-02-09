import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { motion } from 'framer-motion'
import { CheckCircle, Sparkles } from 'lucide-react'

interface ProjectCardProps {
  title: string
  subtitle: string
  description: string
  features: string[]
  icon: React.ReactNode
  gradient: string
  highlights?: string[]
}

const ProjectCard = ({ title, subtitle, description, features, icon, gradient, highlights }: ProjectCardProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <motion.div
          whileHover={{ y: -8, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          <Card className="cursor-pointer h-full hover:shadow-2xl transition-all border-2 border-slate-200 hover:border-rust-400 bg-white overflow-hidden group">
            <CardHeader className="space-y-4">
              <div className={`w-16 h-16 sm:w-18 sm:h-18 rounded-xl ${gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                {icon}
              </div>
              <div>
                <CardTitle className="text-xl sm:text-2xl font-display font-bold text-slate-900 group-hover:text-rust-600 transition-colors mb-2">
                  {title}
                </CardTitle>
                <CardDescription className="text-sm sm:text-base text-slate-600 font-medium">
                  {subtitle}
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-600 line-clamp-3 leading-relaxed text-sm sm:text-base">
                {description}
              </p>
              <Button
                variant="outline"
                className="w-full border-2 border-slate-300 hover:border-rust-600 hover:bg-rust-50 hover:text-rust-700 font-semibold"
              >
                Learn More →
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </DialogTrigger>

      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 mb-6">
            <div className={`w-20 h-20 rounded-2xl ${gradient} flex items-center justify-center flex-shrink-0 shadow-xl`}>
              {icon}
            </div>
            <div className="flex-1">
              <DialogTitle className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                {title}
              </DialogTitle>
              <DialogDescription className="text-base sm:text-lg text-slate-600 font-medium">
                {subtitle}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-8">
          {/* Project Highlights */}
          {highlights && highlights.length > 0 && (
            <div className="p-6 bg-gradient-to-br from-rust-50 to-terra-50 rounded-2xl border-2 border-rust-200">
              <h4 className="font-display font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
                <Sparkles className="text-rust-600" size={20} />
                Project Highlights
              </h4>
              <div className="space-y-3">
                {highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-rust-600 rounded-full mt-2 flex-shrink-0" />
                    <p className="text-slate-700 leading-relaxed">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* About Section */}
          <div>
            <h4 className="font-display font-bold text-xl text-slate-900 mb-3">About This Project</h4>
            <p className="text-slate-600 leading-relaxed">{description}</p>
          </div>

          {/* Features Section */}
          <div>
            <h4 className="font-display font-bold text-xl text-slate-900 mb-4">Key Features</h4>
            <div className="space-y-3">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <CheckCircle className="text-rust-600 flex-shrink-0 mt-0.5" size={20} />
                  <span className="text-slate-700 leading-relaxed">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Footer Note */}
          <div className="pt-6 border-t-2 border-slate-200">
            <p className="text-sm text-slate-500 italic leading-relaxed">
              This project represents Routes Worldwide's commitment to bringing innovative
              international concepts to transform infrastructure and improve quality of life
              across communities worldwide.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ProjectCard
