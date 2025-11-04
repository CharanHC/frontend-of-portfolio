import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const categories = ['All', 'Academic', 'Internship', 'Skill Development'] as const;

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Academic' | 'Internship' | 'Skill Development'>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section
      className="py-20 px-6 md:px-10 lg:px-16 bg-slate-900 text-gray-200 min-h-screen"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* ======= Heading ======= */}
        <motion.h2
          id="projects-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-12 bg-gradient-to-r from-indigo-400 to-teal-400 bg-clip-text text-transparent"
        >
          Projects & Experience
        </motion.h2>

        {/* ======= Filter Buttons ======= */}
        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2.5 rounded-full border text-sm font-medium tracking-wide transition-all duration-300 
              ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-indigo-500 to-teal-500 text-white shadow-lg shadow-indigo-500/30 scale-105'
                  : 'border-slate-700 bg-slate-800 text-gray-400 hover:text-white hover:border-indigo-400 hover:scale-105'
              }`}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>

        {/* ======= Project Grid ======= */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="wait">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4 }}
                whileHover={{
                  y: -8,
                  boxShadow: '0px 0px 20px rgba(99,102,241,0.3)',
                }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ======= Empty State ======= */}
        {filteredProjects.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-400 mt-10"
          >
            No projects found in this category.
          </motion.p>
        )}
      </div>
    </section>
  );
}
