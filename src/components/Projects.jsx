import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, X } from 'lucide-react'

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'Online Recruitment Fraud Detection System',
      category: 'Deep Learning & NLP',
      shortDesc: 'Advanced ML system for detecting fraudulent job postings using BERT and SMOTE techniques',
      fullDesc: `A comprehensive fraud detection system that leverages state-of-the-art Natural Language Processing and Deep Learning to identify fraudulent job postings with high accuracy. This project addresses the critical issue of online recruitment fraud that affects millions of job seekers globally.`,
      problem: 'Online job fraud is a growing concern with only 4.39% fraud cases in imbalanced datasets, making detection extremely challenging.',
      solution: [
        'Implemented BERT (Bidirectional Encoder Representations from Transformers) for generating 768-dimensional embeddings from job posting text',
        'Applied advanced SMOTE variants (LVQ_SMOTE, SMOBD_SMOTE) to handle severe class imbalance, achieving 50% balanced distribution',
        'Developed multiple balanced models: BERT_LVQ_SMOTE, BERT_SMOBD_SMOTE, BERT_BorderlineSMOTE',
        'Created FastAPI-based inference endpoints for real-time fraud prediction',
        'Built complete ML pipeline with artifact generation, model training, and deployment using GitHub integration'
      ],
      results: [
        'Achieved 87-88% fraud detection accuracy on test data',
        'Successfully balanced dataset from 4.39% to 50% using SMOTE techniques',
        'Deployed production-ready API for real-time predictions',
        'Generated comprehensive t-SNE visualizations showing clear cluster separation after SMOTE balancing'
      ],
      tech: ['Python', 'BERT', 'PyTorch', 'SMOTE', 'FastAPI', 'Scikit-learn', 'Pandas', 'NumPy', 't-SNE'],
      github: 'https://github.com/jaisnavs/Online-Recruitment-Fraud-Detection',
      demo: '#',
      image: '/assets/projects/fraud-smote-smobd.png',
      highlights: [
        'Deep Learning with BERT',
        'Class Imbalance Handling',
        'Production API',
        'Real-time Inference'
      ]
    },
    {
      id: 2,
      title: 'Sales & Customer Funnel Dashboard',
      category: 'Business Intelligence & Analytics',
      shortDesc: 'Interactive Power BI dashboard for comprehensive sales analysis and customer behavior tracking',
      fullDesc: `An advanced analytics dashboard built with Power BI that provides deep insights into sales performance, customer behavior, and business metrics. This dashboard transforms raw transactional data into actionable business intelligence.`,
      problem: 'Businesses struggle to gain actionable insights from scattered sales data across multiple channels and customer touchpoints.',
      solution: [
        'Designed comprehensive Power BI dashboard with multiple KPI cards and visualizations',
        'Implemented advanced DAX calculations for metrics like LTV, Repeat Rate, and Purchase Frequency',
        'Created geographic sales distribution with interactive map visualizations',
        'Built trend analysis with time-series forecasting capabilities',
        'Developed customer segmentation views (Single Order vs Repeat Customers)',
        'Integrated payment gateway analysis with distribution breakdowns'
      ],
      metrics: [
        'Net Sales: $4,180,874 with trend analysis',
        'Net Average Order: $562.63',
        'Total Quantity: 7,534K units',
        'Customer Metrics: 2,392 Single Order, 2,039 Repeat (46.02% repeat rate)',
        'Customer Lifetime Value: $943.6',
        'Purchase Frequency: 1.68 orders per customer'
      ],
      features: [
        'Real-time KPI monitoring with card visuals',
        'Trend Over Time with dual-axis charts showing sales patterns',
        'Payment Gateway Distribution (Shopify, PayPal, Gift Card, Amazon, Manual)',
        'Geographic analysis with city-level sales breakdown',
        'Product Type performance analysis',
        'Interactive filters and drill-down capabilities'
      ],
      tech: ['Power BI', 'DAX', 'Power Query', 'ETL', 'Data Modeling', 'Excel'],
      github: '#',
      demo: 'https://app.powerbi.com/links/cBsDUDZg4q?ctid=8b0557e9-eaf7-45bb-be5c-1363198435f2&pbi_source=linkShare',
      image: '/assets/projects/sales-dashboard.png',
      highlights: [
        'Advanced Analytics',
        'KPI Tracking',
        'Geographic Insights',
        'Customer Segmentation'
      ]
    },
    {
      id: 3,
      title: 'Weather Forecast & Air Quality Dashboard',
      category: 'Data Visualization & API Integration',
      shortDesc: 'Real-time weather monitoring dashboard with air quality metrics and 7-day forecast',
      fullDesc: `A sophisticated weather monitoring system that integrates multiple weather APIs to provide comprehensive environmental data, air quality metrics, and forecasting capabilities. The dashboard serves weather-dependent businesses and environmental monitoring needs.`,
      problem: 'Businesses and individuals need consolidated weather and air quality information for decision-making, but data is scattered across multiple sources.',
      solution: [
        'Integrated Weather API for real-time data (current, forecast, and AQI)',
        'Built responsive dashboard with multiple city support (Coimbatore, Chennai, Bangalore)',
        'Implemented 7-day weather forecast with temperature trend visualization',
        'Created comprehensive Air Quality Index monitoring with all pollutants',
        'Transformed raw JSON API data in Power Query for optimal accessibility',
        'Designed intuitive UI with categorized metrics and color-coded indicators'
      ],
      features: [
        'Current Weather: Temperature (26.2°C), conditions, precipitation probability',
        'Air Quality Index: Unhealthy level monitoring with CO, PM10, PM2.5, O3, SO2, NO2 levels',
        'Detailed Metrics: Visibility (5), Wind Speed (19.80), Pressure (29.83), Humidity (84%)',
        'Forecast: 7-day temperature trends with min/max values',
        'Sun Data: Sunrise (06:12 AM) and Sunset (06:39 PM) times',
        'Multi-city Support: Quick switching between Coimbatore, Chennai, Bangalore'
      ],
      impact: [
        'Real-time environmental monitoring for health-conscious users',
        'Weather-dependent business planning capabilities',
        'Air quality alerts for outdoor activity planning',
        'Historical trend analysis for pattern recognition'
      ],
      tech: ['Power BI', 'Weather API', 'Power Query', 'JSON', 'Data Transformation', 'DAX'],
      github: '#',
      demo: 'https://app.powerbi.com/links/7jSgL-VVai?ctid=8b0557e9-eaf7-45bb-be5c-1363198435f2&pbi_source=linkShare&bookmarkGuid=dcc9b760-f651-4dfa-86bd-5d631f992118',
      image: '/assets/projects/weather-dashboard.png',
      highlights: [
        'API Integration',
        'Real-time Data',
        'Air Quality Monitoring',
        'Multi-city Support'
      ]
    },
    {
      id: 4,
      title: 'Customer Segmentation using K-Means Clustering',
      category: 'Machine Learning & Unsupervised Learning',
      shortDesc: 'Advanced customer segmentation system using K-Means algorithm with elbow method optimization',
      fullDesc: `A comprehensive customer segmentation project that applies unsupervised machine learning to group 1000+ customers based on spending habits and demographics. This project demonstrates the entire ML workflow from data preprocessing to model convergence visualization.`,
      problem: 'Businesses need to understand customer segments for targeted marketing, but manual segmentation is time-consuming and often inaccurate.',
      solution: [
        'Implemented K-Means clustering algorithm from scratch with visualization of convergence',
        'Applied Elbow Method to determine optimal number of clusters (k=3)',
        'Performed extensive data cleaning and feature scaling for 1000+ customer records',
        'Created iteration-by-iteration visualizations showing centroid movement and cluster formation',
        'Applied PCA (Principal Component Analysis) for dimensionality reduction and visualization',
        'Analyzed customer spending patterns and demographics for business insights'
      ],
      methodology: [
        'Data Preprocessing: Cleaned messy data, handled missing values, scaled features',
        'Elbow Method: Analyzed distortion scores from k=2 to k=9, identified optimal k=3',
        'K-Means Implementation: Visualized 5 iterations showing convergence process',
        'Final Clustering: PCA projection showing clear cluster separation',
        'Model Evaluation: Distortion score of 2,431,454.859 at k=3'
      ],
      insights: [
        'Successfully segmented customers into 3 distinct groups based on behavior',
        'Cluster 0: One segment of customers with specific spending patterns',
        'Cluster 1: Largest segment representing majority customer base',
        'Cluster 2: Niche segment with unique characteristics',
        'Clear cluster separation visible in t-SNE and PCA visualizations'
      ],
      tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'K-Means', 'PCA', 'Elbow Method'],
      github: 'https://github.com/jaisnavs/customer_segmentation',
      demo: 'https://colab.research.google.com/drive/19-587OCVRjSzDbWdQI9yzFG5qJDVI7Df',
      image: '/assets/projects/customer-segmentation.png',
      highlights: [
        'Unsupervised Learning',
        'Elbow Method',
        'PCA Visualization',
        'Convergence Analysis'
      ]
    },
    {
      id: 5,
      title: 'Home Price Prediction Model',
      category: 'Machine Learning & Regression',
      shortDesc: 'Flask-based ML application for predicting home prices using XGBoost and ensemble methods',
      fullDesc: `A production-ready machine learning application that predicts home prices based on various features like location, size, amenities, and market conditions. This project showcases the complete ML lifecycle from data collection to web deployment.`,
      problem: 'Real estate pricing lacks transparency and accuracy, making it difficult for buyers and sellers to determine fair market value.',
      solution: [
        'Developed XGBoost-based regression model for accurate price predictions',
        'Performed comprehensive feature engineering on housing dataset',
        'Implemented Flask web application with user-friendly interface',
        'Created REST API for model inference',
        'Applied ensemble methods for improved prediction accuracy',
        'Deployed model with proper validation and error handling'
      ],
      features: [
        'Input features: Square footage, location, bedrooms, bathrooms, amenities',
        'Real-time price predictions with confidence intervals',
        'Web interface for easy user interaction',
        'API endpoint for integration with other systems',
        'Model explainability showing feature importance'
      ],
      tech: ['Python', 'Flask', 'XGBoost', 'Scikit-learn', 'Pandas', 'NumPy', 'HTML/CSS', 'JavaScript'],
      github: 'https://github.com/jaisnavs/house-price-prediction',
      demo: '#',
      image: '/assets/projects/fraud-original.png',
      highlights: [
        'XGBoost Algorithm',
        'Flask Deployment',
        'Feature Engineering',
        'REST API'
      ]
    }
  ]

  return (
    <section id="projects" className="section-container">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Featured <span className="heading-gradient">Projects</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto mb-12" />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-effect rounded-xl card-hover cursor-pointer overflow-hidden"
              onClick={() => setSelectedProject(project)}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden bg-dark-700">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent" />
                <div className="absolute top-4 right-4">
                  <span className="text-xs font-semibold px-3 py-1 bg-primary-600/90 text-white 
                                 rounded-full border border-primary-400/30 backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-primary-400">
                  {project.title}
                </h3>

                <p className="text-gray-300 mb-4 line-clamp-3">
                  {project.shortDesc}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.highlights.map((highlight, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 bg-dark-700 text-gray-300 rounded"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.slice(0, 4).map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 bg-primary-900/30 text-primary-300 rounded 
                               border border-primary-700/30"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 4 && (
                    <span className="text-xs px-2 py-1 text-gray-400">
                      +{project.tech.length - 4} more
                    </span>
                  )}
                </div>

                <div className="flex gap-3">
                  {project.github !== '#' && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 text-sm text-gray-400 hover:text-primary-400 
                               transition-colors"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  )}
                  {project.demo !== '#' && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 text-sm text-gray-400 hover:text-primary-400 
                               transition-colors"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                  <button className="flex items-center gap-1 text-sm text-gray-400 hover:text-primary-400 
                                   transition-colors ml-auto">
                    View Details →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-effect max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                {/* Project Image */}
                <div className="relative h-64 md:h-80 overflow-hidden rounded-xl mb-6 bg-dark-700">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-xs font-semibold px-3 py-1 bg-primary-600/20 text-primary-400 
                                   rounded-full border border-primary-600/30 mb-3 inline-block">
                      {selectedProject.category}
                    </span>
                    <h2 className="text-3xl font-bold text-primary-400 mb-2">
                      {selectedProject.title}
                    </h2>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Full Description */}
                <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                  {selectedProject.fullDesc}
                </p>

                {/* Problem */}
                {selectedProject.problem && (
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-primary-400 mb-3">Problem Statement</h3>
                    <p className="text-gray-300 leading-relaxed">{selectedProject.problem}</p>
                  </div>
                )}

                {/* Solution */}
                {selectedProject.solution && (
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-primary-400 mb-3">Solution Approach</h3>
                    <ul className="space-y-2">
                      {selectedProject.solution.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-300">
                          <span className="text-primary-400 mt-1">▹</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Results/Features/Metrics */}
                {(selectedProject.results || selectedProject.features || selectedProject.metrics) && (
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-primary-400 mb-3">
                      {selectedProject.results ? 'Results & Impact' : 
                       selectedProject.features ? 'Key Features' : 'Metrics Tracked'}
                    </h3>
                    <ul className="space-y-2">
                      {(selectedProject.results || selectedProject.features || selectedProject.metrics).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-300">
                          <span className="text-primary-400 mt-1">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech Stack */}
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-primary-400 mb-3">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-primary-900/30 text-primary-300 rounded-lg 
                                 border border-primary-700/30 text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  {selectedProject.github !== '#' && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex items-center gap-2"
                    >
                      <Github size={18} />
                      View Code
                    </a>
                  )}
                  {selectedProject.demo !== '#' && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center gap-2"
                    >
                      <ExternalLink size={18} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects
