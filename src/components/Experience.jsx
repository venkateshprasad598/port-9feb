import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Briefcase, Calendar } from 'lucide-react'

const Experience = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const experiences = [
    {
      company: 'Niyo',
      role: 'Software Development Engineer 2',
      period: '07/2025 – Present',
      location: 'Bangalore, India',
      achievements: [
        'Leading end-to-end frontend development of Niyo\'s Payment SDK for UPI, Cards, and Netbanking',
        'Built highly modular, secure, and scalable SDK used across Flights, Visa, Insurance, and Forex products',
        'Integrated payment APIs with backend teams ensuring reliability and security compliance',
        'Enabled real-time payment updates using polling with intuitive, responsive UI components',
      ],
    },
    {
      company: 'Keenai Global - Financial Services',
      role: 'Software Development Engineer 2 - Frontend',
      period: '02/2022 – 07/2025',
      location: 'Bangalore, India',
      achievements: [
        'Led development of 2 flagship platforms: Keenai Wealth (client-facing) and Keenai Pulse (admin dashboard)',
        'Built wealth management app with KYC onboarding, trading, WebSocket chat, and real-time portfolio tracking for 1,000+ HNI clients',
        'Designed admin dashboard for Family Offices with asset analytics, custodian mapping, and React Flow workflows',
        'Engineered high-performance UI using code-splitting, lazy loading, CDN assets, and Core Web Vitals optimization',
        'Owned frontend architecture, led sprint planning, code reviews, and cross-team Agile collaboration',
        'Built internal app for Relationship Managers with prospect onboarding, multi-step KYC, and portfolio analysis',
      ],
    },
  ]

  return (
    <section id="experience" className="py-16 md:py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 md:mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8 md:mb-12"></div>

          <div className="space-y-6 md:space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="glass p-6 md:p-8 rounded-2xl md:rounded-xl hover:bg-white/10 active:scale-[0.99] transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 md:mb-6">
                  <div className="mb-3 md:mb-0">
                    <h3 className="text-xl md:text-2xl font-bold text-primary mb-2">{exp.company}</h3>
                    <div className="flex items-center gap-2 text-slate-300 mb-2 text-sm md:text-base">
                      <Briefcase size={16} className="md:w-[18px] md:h-[18px]" />
                      <span className="font-semibold">{exp.role}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-sm md:text-base">
                    <Calendar size={16} className="md:w-[18px] md:h-[18px]" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 md:space-y-4">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-300 text-sm md:text-base">
                      <span className="text-primary mt-1 flex-shrink-0">▹</span>
                      <span className="leading-relaxed">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
