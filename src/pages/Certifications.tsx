import React from "react";
import { motion } from "framer-motion";
import { certificates } from "../data/certifications";

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function Certifications() {
  return (
    <section
      className="py-20 px-6 md:px-10 lg:px-16 bg-slate-900 text-gray-200 min-h-screen"
      aria-labelledby="certifications-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* ======= Heading ======= */}
        <motion.h2
          id="certifications-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-12 bg-gradient-to-r from-indigo-400 to-teal-400 bg-clip-text text-transparent"
        >
          Certifications & Achievements
        </motion.h2>

        {/* ======= Certificates Grid ======= */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {certificates.map((cert) => (
            <motion.div
              key={cert.id}
              variants={itemVariants}
              className="group bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:border-indigo-500/50 transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <motion.img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-100 mb-2">
                  {cert.title}
                </h3>
                <p className="text-sm text-gray-400 mb-1">
                  <strong>Issued By:</strong> {cert.issuer}
                </p>
                <p className="text-sm text-gray-400">
                  <strong>Date:</strong> {cert.date}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ======= Empty State ======= */}
        {certificates.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-400 mt-10"
          >
            No certifications available at the moment.
          </motion.p>
        )}
      </div>
    </section>
  );
}
