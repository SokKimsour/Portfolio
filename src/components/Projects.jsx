import { Github, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      title: 'Apple Visual Clone',
      description: 'A precise visual clone of the Apple website.',
      tech: ['HTML', 'CSS', 'JavaScript', 'ReactJS', 'Tailwind CSS'],
      github: '#',
      demo: '#',
      image: './image/Apple.png' 
    },
    {
      title: 'Dreamwork Clone',
      description: 'A replica of the Dreamwork site focusing on structure, typography, and visual hierarchy.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS'],
      github: '#',
      demo: '#',
      image: './image/Dreamwork.png' 
    },
    {
      title: 'Weather App',
      description: 'Real-time weather application fetching data from external APIs with dynamic background updates.',
      tech: ['React', 'API Integration', 'Tailwind CSS', 'JavaScript'],
      github: '#',
      demo: '#',
      image: './image/WeatherApp.png' 
    },
    {
      title: 'To-Do List',
      description: 'A feature-rich task management app with local storage persistence and categorization.',
      tech: ['JavaScript', 'LocalStorage', 'DOM', 'Tailwind CSS'],
      github: '#',
      demo: '#',
      image: './image/ToDo list.png' 
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-950 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured <span className="text-blue-600 dark:text-blue-400">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-blue-600 dark:bg-blue-400 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              variants={item}
              whileHover={{ y: -10 }}
              className="group bg-gray-50 dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl dark:shadow-none dark:border dark:border-gray-800 transition-all duration-300"
            >
              <div className="relative overflow-hidden h-48">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    <a href={project.github} className="p-3 bg-white text-gray-900 rounded-full hover:bg-gray-200 transition-colors" title="View Code">
                        <Github size={20} />
                    </a>
                    <a href={project.demo} className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors" title="Live Demo">
                        <ExternalLink size={20} />
                    </a>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-xs rounded-full font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
