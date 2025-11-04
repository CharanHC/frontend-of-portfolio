export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  category: 'Academic' | 'Internship' | 'Skill Development';
  github?: string;
}

export const projects: Project[] = [
  // 🎓 ACADEMIC PROJECTS
  {
    id: 1,
    title: 'Resort Management System',
    description:
      'Designed and developed a desktop application to streamline bookings, billing, and staff operations. Integrated a GUI with MySQL backend for efficient data management.',
    tech: ['Java', 'MySQL', 'Swing GUI'],
    category: 'Academic',
    github: 'https://github.com/CharanHC',
  },
  {
    id: 2,
    title: 'Signature Identifier',
    description:
      'Developed a signature authentication system to detect forged handwritten signatures for banking and legal systems. Achieved 88% accuracy using OpenCV and MySQL.',
    tech: ['Python', 'OpenCV', 'MySQL'],
    category: 'Academic',
    github: 'https://github.com/CharanHC',
  },
  {
    id: 3,
    title: 'Voice Analysis of Pet',
    description:
      'Created a Deep Neural Network to classify pet emotional states from vocalization data. Enhanced understanding between pets and owners through audio-based emotion detection.',
    tech: ['Python', 'Deep Learning', 'OpenCV', 'TensorFlow'],
    category: 'Academic',
    github: 'https://github.com/CharanHC',
  },
  {
    id: 4,
    title: 'Blood Test Analyzer',
    description:
      'Engineered a web-based tool to analyze scanned blood test reports using OCR and Machine Learning. Achieved 80% detection accuracy through Streamlit interface.',
    tech: ['Python', 'Streamlit', 'Pandas', 'NumPy', 'Tesseract OCR', 'Machine Learning'],
    category: 'Academic',
    github: 'https://github.com/CharanHC',
  },

  // 💼 INTERNSHIP PROJECTS
  {
    id: 5,
    title: 'Escape Room Game Website',
    description:
      'Developed an interactive Escape Room Game website using HTML, CSS, and JavaScript. Integrated Node.js backend for real-time functionality during internship at Varcons Technologies.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MySQL'],
    category: 'Internship',
    github: 'https://github.com/CharanHC',
  },
  {
    id: 6,
    title: 'Unity Venture Company Website',
    description:
      'Built a responsive company website for Unity Venture using HTML, CSS, JS, Node.js, and SQL. Handled both frontend and backend operations during internship.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQL'],
    category: 'Internship',
    github: 'https://github.com/CharanHC',
  },

  // 🧩 SKILL DEVELOPMENT PROJECTS
  {
    id: 7,
    title: 'AI Based Customer Churn Prediction System',
    description:
      'Developed a predictive model to forecast customer churn using Pandas, Scikit-learn, and XGBoost. Deployed REST API with Flask for real-time prediction.',
    tech: ['Python', 'Flask', 'Scikit-learn', 'XGBoost', 'Pandas', 'NumPy'],
    category: 'Skill Development',
    github: 'https://github.com/CharanHC',
  },
  {
    id: 8,
    title: 'Indian Bank API System',
    description:
      'Created a secure banking API prototype with Python and Pandas. Integrated with Unicorn for high-performance data processing and RESTful transactions.',
    tech: ['Python', 'Pandas', 'Unicorn', 'REST API'],
    category: 'Skill Development',
    github: 'https://github.com/CharanHC',
  },
  {
    id: 9,
    title: 'Online note-website  with Login System',
    description:
      'Built a full-stack web app with login system using React, Tailwind CSS, Node.js, and MongoDB. Integrated Google App Manager for authentication.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Google App Manager'],
    category: 'Skill Development',
    github: 'https://github.com/CharanHC',
  },
  {
    id: 10,
    title: 'VectorShift Prototype Website',
    description:
      'Developed an AI-driven prototype website integrating Python backend with React + Tailwind frontend for real-time vector processing and visualization.',
    tech: ['Python', 'React', 'Tailwind CSS', 'AI Integration'],
    category: 'Skill Development',
    github: 'https://github.com/CharanHC',
  },
  {
    id: 11,
    title: 'WhatsApp Clone',
    description:
      'Built a WhatsApp-like chat web app with real-time messaging, authentication, and socket communication using MERN stack.',
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Express'],
    category: 'Skill Development',
    github: 'https://github.com/CharanHC',
  },
  {
    id: 12,
    title: 'Token Generator Website',
    description:
      'Created a token-based authentication system using React, Node.js, and MongoDB for secure session handling and user access.',
    tech: ['React', 'Node.js', 'MongoDB', 'JWT Authentication'],
    category: 'Skill Development',
    github: 'https://github.com/CharanHC',
  },
];
