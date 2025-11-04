import React from 'react';
import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.02 }}
      className="group relative bg-gray-800 rounded-xl p-6 border border-gray-700 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
      role="article"
      aria-labelledby={`project-${project.id}-title`}
    >
      <h3
        id={`project-${project.id}-title`}
        className="text-xl font-bold mb-3 text-white group-hover:text-blue-400 transition-colors"
      >
        {project.title}
      </h3>

      <p className="text-sm text-gray-300 mb-4 leading-relaxed">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((tech) => (
          <motion.span
            key={tech}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, type: 'spring', stiffness: 400 }}
            whileHover={{ scale: 1.05, backgroundColor: '#2563EB', color: '#fff' }}
            className="px-3 py-1.5 bg-slate-700 text-gray-200 rounded-full text-xs font-medium transition-all duration-200"
          >
            {tech}
          </motion.span>
        ))}
      </div>

      <div className="flex items-center gap-4 pt-2 border-t border-gray-700">
        {project.github ? (
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors duration-200"
            aria-label={`View ${project.title} on GitHub`}
            whileHover={{ x: 4 }}
          >
            <Github size={16} />
            GitHub
          </motion.a>
        ) : (
          <span className="text-sm text-gray-500">Source available on request</span>
        )}
      </div>

      {/* Hover effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
      />
    </motion.article>
  );
}
