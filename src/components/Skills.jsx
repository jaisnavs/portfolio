import React from 'react'
import { motion } from 'framer-motion'

const Skills = () => {
  const skillCategories = [
    {
      category: 'Programming Languages',
      skills: [
        { name: 'Python', level: 90 },
        { name: 'SQL (MySQL)', level: 85 },
      ]
    },
    {
      category: 'Data Science & ML Libraries',
      skills: [
        { name: 'NumPy', level: 90 },
        { name: 'Pandas', level: 90 },
        { name: 'Scikit-learn', level: 85 },
        { name: 'PyTorch', level: 80 },
        { name: 'Matplotlib', level: 85 },
        { name: 'Seaborn', level: 85 },
        { name: 'SciPy', level: 75 },
      ]
    },
    {
      category: 'Machine Learning & Deep Learning',
      skills: [
        { name: 'BERT & Transformers', level: 85 },
        { name: 'XGBoost', level: 80 },
        { name: 'K-Means Clustering', level: 85 },
        { name: 'SMOTE (Imbalanced Data)', level: 85 },
        { name: 'Feature Engineering', level: 90 },
        { name: 'Model Deployment', level: 80 },
      ]
    },
    {
      category: 'Data Visualization',
      skills: [
        { name: 'Power BI', level: 90 },
        { name: 'Excel (Advanced)', level: 85 },
        { name: 'DAX', level: 80 },
      ]
    },
    {
      category: 'Cloud & AWS Services',
      skills: [
        { name: 'AWS IAM', level: 75 },
        { name: 'AWS EC2', level: 75 },
        { name: 'AWS S3', level: 80 },
      ]
    },
    {
      category: 'Developer Tools & Frameworks',
      skills: [
        { name: 'Git & GitHub', level: 85 },
        { name: 'Docker', level: 75 },
        { name: 'VSCode', level: 90 },
        { name: 'Jupyter Notebook', level: 90 },
        { name: 'Google Colab', level: 85 },
        { name: 'FastAPI', level: 80 },
        { name: 'Flask', level: 80 },
      ]
    },
    {
      category: 'Web Development',
      skills: [
        { name: 'React', level: 80 },
        { name: 'Node.js', level: 75 },
        { name: 'Express', level: 75 },
        { name: 'MongoDB', level: 75 },
        { name: 'Tailwind CSS', level: 85 },
      ]
    }
  ]

  return (
    <section id="skills" className="section-container bg-dark-800/30">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Technical <span className="heading-gradient">Skills</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto mb-12" />

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="glass-effect p-6 rounded-xl"
            >
              <h3 className="text-xl font-bold text-primary-400 mb-6">
                {category.category}
              </h3>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: (catIndex * 0.1) + (skillIndex * 0.05) }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-primary-400 text-sm font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-dark-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: (catIndex * 0.1) + (skillIndex * 0.05) }}
                        className="h-full bg-gradient-to-r from-primary-600 to-primary-400 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Skills
