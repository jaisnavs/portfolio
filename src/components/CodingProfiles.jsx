import React from 'react'
import { motion } from 'framer-motion'
import { SiGeeksforgeeks, SiLeetcode } from 'react-icons/si'
import { Code2, Trophy, Target } from 'lucide-react'

const CodingProfiles = () => {
  const profiles = [
    {
      platform: 'GeeksforGeeks',
      icon: <SiGeeksforgeeks size={40} />,
      url: 'https://auth.geeksforgeeks.org/user/jaisnav',
      stats: {
        solved: '120+',
        description: 'Problems Solved'
      },
      color: 'from-green-600 to-green-400',
      bgColor: 'bg-green-600/20',
      borderColor: 'border-green-600/30',
      highlights: [
        'Active problem solver',
        'Data Structures & Algorithms',
        'Dynamic Programming',
        'Graph Algorithms'
      ]
    },
    {
      platform: 'LeetCode',
      icon: <SiLeetcode size={40} />,
      url: 'https://leetcode.com/jaisnav',
      stats: {
        solved: '80+',
        description: 'Problems Solved'
      },
      color: 'from-orange-600 to-yellow-400',
      bgColor: 'bg-orange-600/20',
      borderColor: 'border-orange-600/30',
      highlights: [
        'Regular contest participant',
        'Medium & Hard problems',
        'Array & String manipulation',
        'Tree & Graph problems'
      ]
    }
  ]

  return (
    <section id="coding-profiles" className="section-container bg-dark-800/30">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Coding <span className="heading-gradient">Profiles</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto mb-12" />

        {/* Overall Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12"
        >
          <div className="glass-effect p-6 rounded-xl text-center">
            <Code2 size={40} className="text-primary-400 mx-auto mb-3" />
            <div className="text-3xl font-bold text-primary-400 mb-2">200+</div>
            <div className="text-gray-400">Total Problems Solved</div>
          </div>
          <div className="glass-effect p-6 rounded-xl text-center">
            <Trophy size={40} className="text-primary-400 mx-auto mb-3" />
            <div className="text-3xl font-bold text-primary-400 mb-2">2</div>
            <div className="text-gray-400">Active Platforms</div>
          </div>
          <div className="glass-effect p-6 rounded-xl text-center">
            <Target size={40} className="text-primary-400 mx-auto mb-3" />
            <div className="text-3xl font-bold text-primary-400 mb-2">DSA</div>
            <div className="text-gray-400">Focused Expertise</div>
          </div>
        </motion.div>

        {/* Platform Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {profiles.map((profile, index) => (
            <motion.a
              key={index}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className={`glass-effect p-8 rounded-xl border-l-4 ${profile.borderColor} 
                       hover:shadow-2xl hover:shadow-primary-500/20 transition-all duration-300`}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className={`p-3 rounded-lg ${profile.bgColor} border ${profile.borderColor}`}>
                  {profile.icon}
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {profile.platform}
                </h3>
              </div>

              {/* Stats */}
              <div className={`text-center p-6 rounded-lg ${profile.bgColor} border ${profile.borderColor} mb-6`}>
                <div className={`text-5xl font-bold bg-gradient-to-r ${profile.color} bg-clip-text text-transparent mb-2`}>
                  {profile.stats.solved}
                </div>
                <div className="text-gray-400 font-medium">
                  {profile.stats.description}
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-2">
                {profile.highlights.map((highlight, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-gray-300"
                  >
                    <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${profile.color}`} />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              {/* View Profile Button */}
              <div className="mt-6 text-center">
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg 
                              bg-gradient-to-r ${profile.color} text-white font-medium 
                              hover:opacity-90 transition-opacity`}>
                  View Profile →
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default CodingProfiles
