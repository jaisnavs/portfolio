import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react'

const Experience = () => {
  const experience = {
    title: 'Data Engineer',
    company: 'EESAN IT Solution',
    location: 'Bengaluru, India',
    period: 'Feb 2025 - May 2025',
    description: 'Results-oriented AI intern data engineer with demonstrated expertise in developing and deploying machine learning solutions, successfully created revenue prediction home price model using XGBoost and automated inventory control procedures through the examination of historical stock data.',
    responsibilities: [
      'Developed and deployed machine learning models for revenue prediction and inventory optimization',
      'Built robust ETL pipelines for processing and transforming large-scale datasets',
      'Implemented XGBoost-based home price prediction model with high accuracy',
      'Automated inventory control procedures through historical stock data analysis',
      'Oversaw entire project lifecycle from feature engineering to model deployment',
      'Provided strategic decision-making insights through data analysis and ML models',
      'Collaborated with cross-functional teams to deliver data-driven solutions'
    ]
  }

  return (
    <section id="experience" className="section-container bg-dark-800/30">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Work <span className="heading-gradient">Experience</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto mb-12" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-effect p-8 rounded-xl border-l-4 border-primary-500 hover:shadow-2xl 
                        hover:shadow-primary-500/20 transition-all duration-300">
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-primary-400 mb-2">
                  {experience.title}
                </h3>
                <div className="flex items-center gap-2 text-xl text-gray-300 mb-2">
                  <Briefcase size={20} />
                  <span>{experience.company}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 text-gray-400 mb-2">
                  <Calendar size={18} />
                  <span>{experience.period}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <MapPin size={18} />
                  <span>{experience.location}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-300 mb-6 leading-relaxed">
              {experience.description}
            </p>

            {/* Responsibilities */}
            <div>
              <h4 className="text-lg font-semibold text-primary-400 mb-4">
                Key Responsibilities & Achievements:
              </h4>
              <ul className="space-y-3">
                {experience.responsibilities.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-start gap-3 text-gray-300"
                  >
                    <CheckCircle size={20} className="text-primary-500 flex-shrink-0 mt-1" />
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

export default Experience
