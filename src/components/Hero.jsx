import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Phone, MapPin, Code2, Database, Brain } from 'lucide-react'

const Hero = () => {
  const socialLinks = [
    { icon: <Github size={24} />, href: 'https://github.com/jaisnavs', label: 'GitHub' },
    { icon: <Linkedin size={24} />, href: 'https://linkedin.com/in/jaisnav', label: 'LinkedIn' },
    { icon: <Mail size={24} />, href: 'mailto:jaisnavs76@gmail.com', label: 'Email' },
  ]

  const floatingIcons = [
    { icon: <Code2 size={40} />, delay: 0, position: 'top-20 left-10' },
    { icon: <Database size={40} />, delay: 0.2, position: 'top-40 right-20' },
    { icon: <Brain size={40} />, delay: 0.4, position: 'bottom-20 left-20' },
  ]

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated Background Elements */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ delay: item.delay, duration: 1 }}
          className={`absolute ${item.position} text-primary-500 animate-float hidden lg:block`}
          style={{ animationDelay: `${item.delay}s` }}
        >
          {item.icon}
        </motion.div>
      ))}

      <div className="section-container">
        <div className="flex flex-col items-center text-center">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Hi, I'm <span className="heading-gradient">Jaisnav S</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-3xl text-gray-300 mb-6"
            >
              <span className="text-primary-400">Data Engineer</span> |{' '}
              <span className="text-primary-400">ML Engineer</span> |{' '}
              <span className="text-primary-400">DL Specialist</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-lg text-gray-400 max-w-2xl mx-auto mb-8"
            >
              Results-oriented Data Engineer with expertise in developing and deploying machine learning
              solutions, building data pipelines, and creating insightful analytics dashboards. 
              Passionate about transforming data into actionable insights.
            </motion.p>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap justify-center gap-4 mb-8 text-sm text-gray-400"
            >
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-primary-400" />
                <span>+91 8072197533</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-primary-400" />
                <span>jaisnavs76@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-primary-400" />
                <span>Coimbatore, Tamil Nadu</span>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex justify-center gap-4 mb-8"
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 glass-effect rounded-full text-primary-400 hover:text-primary-300 
                           hover:shadow-lg hover:shadow-primary-500/50 transition-all"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <a href="#projects" className="btn-primary">
                View Projects
              </a>
              <a href="#contact" className="btn-secondary">
                Get In Touch
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-primary-400 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-primary-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
