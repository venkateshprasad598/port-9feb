import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const Skills = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['React.js', 'JavaScript', 'TypeScript', 'Redux', 'Next.js', 'React Query', 'Flutter', 'HTML', 'CSS', 'Tailwind CSS'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Backend & Integration',
      skills: ['Node.js', 'Express.js', 'Nest.js', 'MySQL', 'PostgreSQL', 'MongoDB'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'Cloud & DevOps',
      skills: ['AWS S3', 'AWS Lambda', 'CloudWatch', 'CI/CD', 'Git'],
      color: 'from-orange-500 to-red-500',
    },
    {
      title: 'Analytics & Visualization',
      skills: ['Chart.js', 'Recharts', 'Highcharts'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Testing & Architecture',
      skills: ['Jest', 'React Testing Library', 'Micro-frontends', 'Component-driven development', 'Clean Code'],
      color: 'from-indigo-500 to-purple-500',
    },
  ]

  return (
    <section id="skills" className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 md:mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8 md:mb-12"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass p-5 md:p-6 rounded-2xl md:rounded-xl hover:bg-white/10 active:scale-[0.99] transition-all"
              >
                <h3 className={`text-lg md:text-xl font-bold mb-3 md:mb-4 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 md:py-1 bg-white/5 border border-white/10 rounded-full text-xs md:text-sm text-slate-300 hover:bg-white/10 active:scale-95 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certificates */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-12 md:mt-16"
          >
            <h3 className="text-xl md:text-2xl font-bold text-center mb-6 md:mb-8">Certificates</h3>
            <div className="grid md:grid-cols-3 gap-4 md:gap-6">
              {[
                { title: 'JavaScript Algorithms and Data Structures', provider: 'FreeCodeCamp' },
                { title: 'React The Complete Guide', provider: 'Udemy' },
                { title: 'AWS Cloud Fundamentals', provider: 'Coursera' },
              ].map((cert, index) => (
                <div
                  key={index}
                  className="glass p-5 md:p-6 rounded-2xl md:rounded-xl text-center hover:bg-white/10 active:scale-[0.99] transition-all transform hover:scale-105"
                >
                  <div className="text-primary text-3xl mb-3">🏆</div>
                  <h4 className="font-semibold mb-2 text-sm md:text-base">{cert.title}</h4>
                  <p className="text-slate-400 text-xs md:text-sm">{cert.provider}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
