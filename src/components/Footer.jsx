import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Github, Linkedin, Mail, ArrowUp } from 'lucide-react'
import { SiGeeksforgeeks, SiLeetcode } from 'react-icons/si'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: <Github size={20} />, href: 'https://github.com/jaisnavs', label: 'GitHub' },
    { icon: <Linkedin size={20} />, href: 'https://linkedin.com/in/jaisnav', label: 'LinkedIn' },
    { icon: <SiGeeksforgeeks size={20} />, href: 'https://auth.geeksforgeeks.org/user/jaisnav', label: 'GeeksforGeeks' },
    { icon: <SiLeetcode size={20} />, href: 'https://leetcode.com/jaisnav', label: 'LeetCode' },
    { icon: <Mail size={20} />, href: 'mailto:jaisnavs76@gmail.com', label: 'Email' },
  ]

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-dark-900 border-t border-gray-800 mt-20">
      <div className="section-container py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-2xl font-bold heading-gradient mb-4">
              Jaisnav S
            </h3>
            <p className="text-gray-400 mb-4">
              Data Engineer | ML Engineer | DL Specialist
            </p>
            <p className="text-gray-500 text-sm">
              Passionate about transforming data into actionable insights and building 
              intelligent systems that solve real-world problems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-primary-400 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Section */}
          <div>
            <h3 className="text-lg font-semibold text-primary-400 mb-4">
              Connect With Me
            </h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 glass-effect rounded-lg text-primary-400 hover:bg-primary-600/20 
                           transition-all border border-transparent hover:border-primary-600/30"
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            © {currentYear} Jaisnav S. All rights reserved. Built with{' '}
            <Heart size={14} className="inline text-red-500" /> using React & Tailwind CSS
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 bg-primary-600 rounded-full text-white hover:bg-primary-700 
                     transition-all shadow-lg hover:shadow-primary-500/50"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
