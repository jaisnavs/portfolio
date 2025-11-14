import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react'

const Education = () => {
  const education = {
    degree: 'Bachelor of Technology in Information Technology',
    institution: 'Government College of Technology',
    location: 'Coimbatore, Tamil Nadu',
    period: '2023 - 2026',
    cgpa: '7.8/10',
    highlights: [
      'Strong foundation in Data Structures and Algorithms',
      'Specialized coursework in Machine Learning and Deep Learning',
      'Database Management Systems and Data Engineering',
      'Cloud Computing and Distributed Systems',
      'Active participant in coding competitions and hackathons'
    ]
  }

  return (
    <section id="education" className="section-container">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="heading-gradient">Education</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto mb-12" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-effect p-8 rounded-xl border-l-4 border-primary-500 
                        hover:shadow-2xl hover:shadow-primary-500/20 transition-all duration-300">
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <GraduationCap size={32} className="text-primary-400" />
                  <h3 className="text-2xl font-bold text-primary-400">
                    {education.degree}
                  </h3>
                </div>
                <p className="text-xl text-gray-300 mb-2">
                  {education.institution}
                </p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 text-gray-400 mb-2 justify-end">
                  <Calendar size={18} />
                  <span>{education.period}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 justify-end">
                  <MapPin size={18} />
                  <span>{education.location}</span>
                </div>
              </div>
            </div>

            {/* CGPA Badge */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600/20 
                            border border-primary-600/30 rounded-lg">
                <Award size={20} className="text-primary-400" />
                <span className="text-lg font-semibold text-primary-400">
                  CGPA: {education.cgpa}
                </span>
              </div>
            </div>

            {/* Highlights */}
            <div>
              <h4 className="text-lg font-semibold text-primary-400 mb-4">
                Academic Highlights & Coursework:
              </h4>
              <ul className="space-y-3">
                {education.highlights.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-start gap-3 text-gray-300"
                  >
                    <span className="text-primary-400 text-xl mt-0.5">▹</span>
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Education
