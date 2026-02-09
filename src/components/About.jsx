import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Code2, Rocket, Users, Award } from 'lucide-react'

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const highlights = [
    {
      icon: <Code2 size={24} />,
      title: '4+ Years',
      description: 'Professional Experience',
    },
    {
      icon: <Rocket size={24} />,
      title: 'High Performance',
      description: 'Optimized Web Applications',
    },
    {
      icon: <Users size={24} />,
      title: 'Team Leadership',
      description: 'Led Frontend Architecture',
    },
    {
      icon: <Award size={24} />,
      title: 'Certified',
      description: 'AWS & React Expert',
    },
  ]

  return (
    <section id="about" className="py-16 md:py-20 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 md:mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8 md:mb-12"></div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-4 md:space-y-6">
              <p className="text-base md:text-lg text-slate-300 leading-relaxed">
                Frontend developer with <span className="text-primary font-semibold">4 years of experience</span> building scalable, high-performance user interfaces using React.js, TypeScript, Redux, and modern frameworks like Next.js.
              </p>
              <p className="text-base md:text-lg text-slate-300 leading-relaxed">
                Currently leading the development of <span className="text-primary font-semibold">Niyo's Payment SDK</span>, enabling seamless payments across UPI, Cards, and Netbanking for all Niyo travel products.
              </p>
              <p className="text-base md:text-lg text-slate-300 leading-relaxed">
                Previously at Keenai Global, I led the development of two flagship platforms serving 1,000+ HNI clients, focusing on wealth management, real-time portfolio tracking, and admin dashboards with advanced data visualization.
              </p>
              <p className="text-base md:text-lg text-slate-300 leading-relaxed">
                Passionate about clean code, performance optimization, accessibility, and creating exceptional user experiences.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="glass p-5 md:p-6 rounded-2xl md:rounded-xl hover:bg-white/10 active:scale-95 transition-all transform hover:scale-105"
                >
                  <div className="text-primary mb-2 md:mb-3">{item.icon}</div>
                  <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2">{item.title}</h3>
                  <p className="text-slate-400 text-xs md:text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
