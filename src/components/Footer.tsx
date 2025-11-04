import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

const SOCIAL_LINKS = [
  {
    icon: Github,
    href: 'https://github.com/CharanHC',
    label: 'GitHub',
    ariaLabel: 'Visit my GitHub profile',
  },
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/charan-h-c/',
    label: 'LinkedIn',
    ariaLabel: 'Visit my LinkedIn profile',
  },
  {
    icon: Mail,
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=cc2380004@gmail.com',
    label: 'Email',
    ariaLabel: 'Send me an email via Gmail',
  },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      className="bg-slate-900 border-t border-slate-800 text-gray-300 text-center py-8 relative overflow-hidden"
      role="contentinfo"
      aria-label="Footer with social and copyright links"
    >
      {/* Accent Gradient Line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-blue-600" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        {/* COPYRIGHT */}
        <div className="mb-6">
          <p className="text-sm md:text-base text-gray-400 leading-relaxed">
            © {CURRENT_YEAR} <strong>Charan H C</strong>. All rights reserved.
          </p>
          <div className="flex items-center justify-center gap-1 mt-1 text-xs text-gray-500">
            <span>Built with</span>
            <Heart size={14} className="text-red-500 animate-pulse" />
            <span>React • TypeScript • Tailwind CSS</span>
          </div>
        </div>

        {/* SOCIAL ICONS */}
        <div className="flex justify-center items-center gap-8 mb-5">
          {SOCIAL_LINKS.map(({ icon: Icon, href, ariaLabel, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -3 }}
              whileTap={{ scale: 0.95 }}
              aria-label={ariaLabel}
              className="relative group text-gray-400 hover:text-[#3498db] transition-all duration-200"
            >
              <Icon size={22} className="transition-transform group-hover:scale-110" />

              {/* Hover Glow */}
              <span className="absolute inset-0 rounded-full bg-[#3498db]/20 blur-md opacity-0 group-hover:opacity-100 transition-all" />

              {/* Tooltip */}
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-white bg-slate-800 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-all pointer-events-none">
                {label}
              </span>
            </motion.a>
          ))}
        </div>

        {/* OPTIONAL LINKS */}
        <div className="text-xs text-gray-500">
          <a href="/privacy" className="hover:text-[#3498db] transition-colors">
            Privacy Policy
          </a>{' '}
          |{' '}
          <a href="/terms" className="hover:text-[#3498db] transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
