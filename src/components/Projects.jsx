import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Code } from 'lucide-react'

const Projects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const projects = [
    {
      title: 'Niyo Payment SDK',
      description: 'Modular payment SDK supporting UPI, Cards, and Netbanking. Integrated across Flights, Visa, Insurance, and Forex products with real-time updates.',
      tech: ['React', 'TypeScript', 'Redux', 'REST APIs', 'Polling'],
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Keenai Wealth',
      description: 'Client-facing wealth management platform with KYC onboarding, trading interface, WebSocket chat, and real-time portfolio tracking for 1,000+ HNI clients.',
      tech: ['React', 'TypeScript', 'WebSockets', 'Redux', 'Chart.js'],
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Keenai Pulse',
      description: 'Admin dashboard for Family Offices featuring asset analytics, custodian mapping, and dynamic React Flow workflows with advanced data visualization.',
      tech: ['React', 'TypeScript', 'React Flow', 'Highcharts', 'Redux'],
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Internal RM App',
      description: 'Relationship Manager platform with prospect onboarding, multi-step KYC, asset management, trading interface, and comprehensive portfolio analysis.',
      tech: ['React', 'TypeScript', 'Redux', 'REST APIs', 'Recharts'],
      gradient: 'from-orange-500 to-red-500',
    },
  ]

  return (
    <section id="projects" className="py-16 md:py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 md:mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8 md:mb-12"></div>

          <div className="grid md:grid-cols-2 gap-5 md:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass p-6 md:p-8 rounded-2xl md:rounded-xl hover:bg-white/10 active:scale-[0.99] transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl md:rounded-lg bg-gradient-to-r ${project.gradient} mb-4 flex items-center justify-center`}>
                  <Code className="text-white" size={24} />
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-slate-300 mb-4 leading-relaxed text-sm md:text-base">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 md:py-1 bg-white/5 border border-white/10 rounded-full text-xs md:text-sm text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            className="text-center mt-8 md:mt-12"
          >
            <p className="text-slate-400 text-sm md:text-base">
              More projects available on{' '}
              <a
                href="https://github.com/venkateshprasad"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                GitHub
              </a>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
