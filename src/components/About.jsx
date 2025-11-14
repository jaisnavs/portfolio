import React from 'react'
import { motion } from 'framer-motion'
import { Code, Database, Brain, TrendingUp } from 'lucide-react'

const About = () => {
  const highlights = [
    {
      icon: <Code size={32} />,
      title: 'Data Engineering',
      description: 'Building robust data pipelines and ETL workflows with Python, SQL, and cloud technologies'
    },
    {
      icon: <Brain size={32} />,
      title: 'Machine Learning',
      description: 'Developing and deploying ML models for fraud detection, clustering, and predictive analytics'
    },
    {
      icon: <Database size={32} />,
      title: 'Big Data & Analytics',
      description: 'Creating interactive dashboards and visualizations using Power BI and Python libraries'
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Problem Solving',
      description: '120+ problems solved across GeeksforGeeks and LeetCode platforms'
    }
  ]

  return (
    <section id="about" className="section-container">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          About <span className="heading-gradient">Me</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto mb-12" />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              I'm a passionate <span className="text-primary-400 font-semibold">Data Engineer</span> currently 
              working at EESAN IT Solution in Bengaluru. With a strong foundation in Information Technology 
              from Government College of Technology, Coimbatore, I specialize in transforming complex data 
              challenges into elegant solutions.
            </p>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              My expertise spans across the entire <span className="text-primary-400 font-semibold">data science lifecycle</span> - 
              from data collection and cleaning to building sophisticated machine learning models and 
              deploying them in production environments. I'm particularly passionate about using 
              <span className="text-primary-400 font-semibold"> BERT and deep learning</span> for NLP tasks 
              and creating insightful visualizations with Power BI.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              When I'm not coding, you'll find me solving algorithmic problems on competitive programming 
              platforms or exploring the latest advancements in AI/ML technologies.
            </p>
          </motion.div>

          {/* Right Side - Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-effect p-6 rounded-xl card-hover"
              >
                <div className="text-primary-400 mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

export default About
