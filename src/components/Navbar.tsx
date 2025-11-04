import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Download } from 'lucide-react';

interface Props {
  dark: boolean;
  setDark: (d: boolean) => void;
}

// ✅ Navigation links (added Certifications)
const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/certifications', label: 'Certifications' }, // ✅ New link
  { to: '/contact', label: 'Contact' },
];

const SUBTITLE = 'Full Stack • Frontend • AI-ML Developer';

// ===== Animation variants =====
const navbarVariants = {
  hidden: { opacity: 0, y: -50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const linkVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.2 + i * 0.1, duration: 0.3, type: 'spring', stiffness: 300 },
  }),
};

const mobileMenuVariants = {
  hidden: { opacity: 0, height: 0, scaleY: 0 },
  visible: { opacity: 1, height: 'auto', scaleY: 1, transition: { duration: 0.3, ease: 'easeInOut' } },
  exit: { opacity: 0, height: 0, scaleY: 0, transition: { duration: 0.2, ease: 'easeInOut' } },
};

// ===== Navbar Component =====
export default function Navbar({ dark, setDark }: Props) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <motion.nav
      variants={navbarVariants}
      initial="hidden"
      animate="visible"
      className="fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-lg border-b border-slate-700 shadow-sm"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* ===== Logo ===== */}
          <motion.div
            className="flex items-center gap-4 flex-shrink-0"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <Link
              to="/"
              className="text-2xl font-bold bg-gradient-to-r from-[#3498db] to-blue-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200"
              aria-label="Go to home page"
            >
              Charan H C
            </Link>
            <span className="hidden sm:block text-sm text-gray-300 font-medium">{SUBTITLE}</span>
          </motion.div>

          {/* ===== Desktop Navigation ===== */}
          <motion.div className="hidden md:flex items-center gap-2" initial="hidden" animate="visible">
            {NAV_LINKS.map((link, index) => (
              <motion.div key={link.to} variants={linkVariants} custom={index}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-[#3498db] text-white shadow-md'
                        : 'text-gray-300 hover:bg-gray-800 hover:text-[#3498db]'
                    }`
                  }
                  onClick={closeMobileMenu}
                  aria-current={({ isActive }) => (isActive ? 'page' : undefined)}
                >
                  {link.label}
                </NavLink>
              </motion.div>
            ))}
          </motion.div>

          {/* ===== Resume Button + Mobile Toggle ===== */}
          <div className="flex items-center gap-3">
            <motion.a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-4 py-2 bg-[#3498db] text-white rounded-lg font-medium hover:bg-[#2980b9] focus:outline-none focus:ring-2 focus:ring-[#3498db] focus:ring-offset-2 transition-all duration-200 shadow-md hover:shadow-lg"
              aria-label="Download resume PDF"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <Download size={16} />
              Resume
            </motion.a>

            {/* ===== Mobile Menu Button ===== */}
            <motion.button
              onClick={toggleMobileMenu}
              className="md:hidden p-2 rounded-lg hover:bg-slate-800 transition-colors duration-200"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </div>

        {/* ===== Mobile Menu ===== */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="md:hidden overflow-hidden border-t border-slate-700 bg-slate-900/95"
            >
              <div className="py-4 space-y-2 px-2">
                {NAV_LINKS.map((link, index) => (
                  <motion.div key={link.to} variants={linkVariants} custom={index}>
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `block px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 w-full text-left ${
                          isActive
                            ? 'bg-[#3498db] text-white'
                            : 'text-gray-300 hover:bg-gray-800 hover:text-[#3498db]'
                        }`
                      }
                      onClick={closeMobileMenu}
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
