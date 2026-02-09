import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, MapPin, Phone, ArrowDown } from 'lucide-react'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-64 h-64 md:w-96 md:h-96 bg-primary/20 rounded-full blur-3xl -top-32 -left-32 md:-top-48 md:-left-48 animate-pulse"></div>
        <div className="absolute w-64 h-64 md:w-96 md:h-96 bg-secondary/20 rounded-full blur-3xl -bottom-32 -right-32 md:-bottom-48 md:-right-48 animate-pulse delay-1000"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 md:py-20 relative z-10"
      >
        <div className="text-center">
          <motion.div variants={itemVariants} className="mb-4 md:mb-6">
            <span className="text-primary text-base md:text-lg font-medium">Hello, I'm</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 px-4"
          >
            <span className="gradient-text">Venkatesh Prasad</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl sm:text-2xl md:text-3xl text-slate-300 mb-6 md:mb-8"
          >
            Frontend Developer
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto mb-8 md:mb-12 px-4"
          >
            4 years of experience crafting scalable, performant UIs with React.js, TypeScript, and modern web technologies
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 md:gap-4 mb-8 md:mb-12 px-4"
          >
            <a
              href="mailto:venkateshprasad.pb@gmail.com"
              className="flex items-center justify-center gap-2 px-6 py-3.5 md:py-3 bg-primary hover:bg-primary/80 active:scale-95 rounded-xl md:rounded-lg transition-all transform hover:scale-105 font-medium shadow-lg shadow-primary/20"
            >
              <Mail size={20} />
              Get in Touch
            </a>
            <a
              href="https://github.com/venkateshprasad598"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3.5 md:py-3 glass hover:bg-white/10 active:scale-95 rounded-xl md:rounded-lg transition-all transform hover:scale-105 font-medium"
            >
              <Github size={20} />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/venkateshprasad598/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3.5 md:py-3 glass hover:bg-white/10 active:scale-95 rounded-xl md:rounded-lg transition-all transform hover:scale-105 font-medium"
            >
              <Linkedin size={20} />
              LinkedIn
            </a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 md:gap-6 text-slate-400 text-sm md:text-base"
          >
            <div className="flex items-center justify-center gap-2">
              <MapPin size={18} />
              <span>Bangalore, India</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Phone size={18} />
              <span>9019480863</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-6 md:bottom-10 left-1/2 transform -translate-x-1/2 hidden sm:block"
        >
          <ArrowDown className="animate-bounce text-primary" size={32} />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
