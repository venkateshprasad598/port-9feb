import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react'

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      label: 'Email',
      value: 'venkateshprasad.pb@gmail.com',
      link: 'mailto:venkateshprasad.pb@gmail.com',
    },
    {
      icon: <Phone size={24} />,
      label: 'Phone',
      value: '9019480863',
      link: 'tel:9019480863',
    },
    {
      icon: <MapPin size={24} />,
      label: 'Location',
      value: 'Bangalore, India',
    },
  ]

  const socialLinks = [
    {
      icon: <Github size={24} />,
      label: 'GitHub',
      link: 'https://github.com/venkateshprasad598',
    },
    {
      icon: <Linkedin size={24} />,
      label: 'LinkedIn',
      link: 'https://www.linkedin.com/in/venkateshprasad598/',
    },
  ]

  return (
    <section id="contact" className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 md:mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-8 md:mb-12"></div>

          <div className="max-w-4xl mx-auto">
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-center text-base md:text-lg text-slate-300 mb-8 md:mb-12 px-4"
            >
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </motion.p>

            <div className="grid md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                  className="glass p-5 md:p-6 rounded-2xl md:rounded-xl text-center hover:bg-white/10 active:scale-[0.99] transition-all"
                >
                  <div className="text-primary mb-3 flex justify-center">{item.icon}</div>
                  <h3 className="font-semibold mb-2 text-sm md:text-base">{item.label}</h3>
                  {item.link ? (
                    <a
                      href={item.link}
                      className="text-slate-400 hover:text-primary transition-colors text-xs md:text-sm break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-slate-400 text-xs md:text-sm">{item.value}</p>
                  )}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="flex justify-center gap-4 md:gap-6"
            >
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass p-4 md:p-5 rounded-2xl md:rounded-xl hover:bg-white/10 active:scale-95 transition-all transform hover:scale-110"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
