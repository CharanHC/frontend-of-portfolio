import React from "react";
import { motion } from "framer-motion";

// ===== DATA =====
const SUMMARY_TEXT =`Computer Science graduate from <strong>Visvesvaraya Technological University (VTU)</strong> with a strong foundation in
<strong>software development</strong>, <strong>web technologies</strong>, and <strong>machine learning</strong>.
Proficient in <strong>Python, React.js, Node.js,Css,Html</strong>,with hands-on internship experience in
<strong> full-stack web development</strong> and <strong>AI projects</strong>.
Passionate about building <strong>scalable and impactful software solutions</strong>.
Seeking a full-time role as a <strong>Software Engineer</strong> or <strong>Full Stack Developer</strong> to contribute and
grow in a dynamic development team.`;

const EDUCATION = {
  degree: "B.E. in Computer Science & Engineering",
  university: "Visvesvaraya Technological University (VTU)",
  duration: "Dec 2021 – Jun 2025",
  cgpa: "8.04",
};

const SKILLS_CATEGORIES = [
  { title: "Languages", items: ["Java", "Python", "C", "JavaScript", "HTML", "CSS"] },
  { title: "Frameworks & Tools", items: ["React.js", "Node.js", "GitHub", "VS Code", "Streamlit", "Tesseract OCR"] },
  { title: "Libraries", items: ["Pandas", "NumPy"] },
  { title: "Database & Other", items: ["MySQL", "Linux", "JSON"] },
];

const INTERNSHIPS = [
  {
    title: "Web Development Intern",
    company: "Varcons Technologies Pvt. Ltd (Remote)",
    duration: "Oct 2023 – Nov 2023",
    responsibilities: [
      "Developed a full-stack Escape Room Game website with interactive UI using HTML, CSS, and JavaScript; integrated backend using Node.js.",
      "Built Unity Venture Company website handling front-end and back-end with MySQL for dynamic content.",
      "Collaborated with a small team to understand real-world deployment and client interaction.",
    ],
  },
  {
    title: "AI & ML Intern",
    company: "Rooman Technologies Pvt. Ltd, Gadag",
    duration: "Dec 2024 – Mar 2025",
    responsibilities: [
      "Completed a 480-hour certification in AI and Java under a nationally recognized training program.",
      "Built a Contextual Sentiment Analysis System using NLP to analyze and classify sentiments from text inputs.",
      "Gained practical experience in supervised learning, model training, and Python-based ML libraries.",
    ],
  },
  {
    title: "DSA Foundation in Java – Winter Internship",
    company: "Coding Ninjas (Remote)",
    duration: "Dec 2023 – Jan 2024",
    responsibilities: [
      "Applied Java to implement various Data Structures and Algorithms.",
      "Enhanced problem-solving skills through daily coding challenges and hands-on assignments.",
    ],
  },
  {
    title: "Software Development Engineer Intern",
    company: " Bluestock Fintech Pvt. Ltd.",
    duration: "Aug 2025 – Sep 2025",
    responsibilities: [
      "Worked as Software developer Engineer Intern in bluestock Fintech For 2 Months And Gain Hand On Experience Software development  ",
    ],
  },
];

const ACHIEVEMENTS = [
  "Completed 3 certified internships: Web Development (Varcons Technologies, 2023), AI & ML (Rooman Technologies, 2024–2025), and DSA in Java (Coding Ninjas, 2023–2024).",
  "Achieved Distinction grades in the 5th, 6th, 7th, and 8th semesters of B.E. in Computer Science at VTU.",
];

// ===== ANIMATION VARIANTS =====
const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const listItemVariants = { hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } };

// Floating variants for badges
const badgeFloat = {
  whileHover: {
    y: [-3, 3, -3],
    transition: { duration: 1.2, repeat: Infinity, ease: "easeInOut" },
  },
};

// ===== COMPONENT =====
export default function About() {
  return (
    <section
      className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900 text-gray-200"
      aria-labelledby="about-heading"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center space-y-8">
        {/* HEADER */}
        <motion.h2
          id="about-heading"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300 bg-clip-text text-transparent mb-6 text-center"
        >
          About Me
        </motion.h2>

        {/* SUMMARY */}
        <motion.div variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <p
            className="text-gray-300 leading-relaxed text-lg text-center"
            dangerouslySetInnerHTML={{ __html: SUMMARY_TEXT }}
          />
        </motion.div>

        {/* EDUCATION */}
        <motion.div variants={itemVariants} className="p-6 bg-slate-800 rounded-xl shadow-lg border border-slate-700 w-full">
          <h3 className="text-xl font-semibold mb-4 text-gray-100 text-center">Education</h3>
          <p className="text-lg font-medium text-gray-100 text-center">
            {EDUCATION.degree} — {EDUCATION.university}
          </p>
          <p className="text-sm text-gray-400 text-center">{EDUCATION.duration}</p>
          <p className="text-sm font-semibold bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-400 bg-clip-text text-transparent text-center">
            CGPA: {EDUCATION.cgpa}
          </p>
        </motion.div>

        {/* SKILLS */}
        <motion.div variants={itemVariants} className="w-full">
          <h3 className="text-xl font-semibold mb-6 text-gray-100 text-center">Skills</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {SKILLS_CATEGORIES.map((category) => (
              <motion.div
                key={category.title}
                initial={{ y: 0 }}
                whileHover={{ scale: 1.03 }}
                className="p-6 bg-slate-800 rounded-xl shadow-md border border-slate-700"
              >
                <h4 className="font-semibold mb-4 text-gray-100 text-center">{category.title}</h4>
                <div className="flex flex-wrap gap-2 justify-center">
                  {category.items.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + skillIndex * 0.05, type: "spring", stiffness: 400 }}
                      className="px-3 py-1.5 bg-slate-700 text-gray-300 rounded-full text-sm font-medium cursor-default hover:bg-primary hover:text-white transition-colors duration-200"
                      whileHover={{ scale: 1.05 }}
                      {...badgeFloat}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* INTERNSHIPS & ACHIEVEMENTS */}
        <div className="max-w-5xl w-full mt-16 space-y-10">
          {/* INTERNSHIPS */}
          <motion.div variants={itemVariants} className="p-6 bg-slate-800 rounded-xl shadow-md border border-slate-700">
            <h3 className="text-xl font-semibold mb-6 text-gray-100 text-center">Internship Experience</h3>
            <div className="space-y-6">
              {INTERNSHIPS.map((internship) => (
                <motion.div key={internship.title} initial="hidden" animate="visible" variants={itemVariants} className="space-y-3">
                  <h4 className="font-medium text-gray-100 text-center">
                    {internship.title} | {internship.company} | {internship.duration}
                  </h4>
                  <ul className="space-y-2">
                    {internship.responsibilities.map((resp, respIndex) => (
                      <motion.li
                        key={respIndex}
                        variants={listItemVariants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: 0.5 + respIndex * 0.1 }}
                        className="text-gray-300 text-sm flex items-start"
                      >
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                        <span className="leading-relaxed">{resp}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ACHIEVEMENTS */}
          <motion.div variants={itemVariants} className="p-6 bg-slate-800 rounded-xl shadow-md border border-slate-700">
            <h3 className="text-xl font-semibold mb-4 text-gray-100 text-center">Achievements</h3>
            <ul className="space-y-2">
              {ACHIEVEMENTS.map((achievement, index) => (
                <motion.li
                  key={index}
                  variants={listItemVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="text-gray-300 text-sm flex items-start"
                >
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                  <span className="leading-relaxed">{achievement}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
