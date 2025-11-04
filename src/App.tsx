import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Certifications from "./pages/Certifications";

export default function App() {
  const [dark, setDark] = useState<boolean>(true);
  const location = useLocation();

  // ===== PAGE ANIMATION VARIANTS =====
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  // 🔴 REMOVED THIS: Your index.css already handles this correctly.
  // This useEffect was part of the conflict.
  /*
  useEffect(() => {
    document.documentElement.style.overflowX = "hidden";
    document.body.style.overflowX = "hidden";
  }, []);
  */

  return (
    // 🔴 REMOVED 'overflow-y-auto'
    // Your index.css handles the body scroll, so #root (this div)
    // should not have its own overflow.
    <div className="flex flex-col min-h-screen bg-slate-900 text-gray-100 overflow-x-hidden">
      {/* ===== Navbar ===== */}
      <Navbar dark={dark} setDark={setDark} />

      {/* ===== Page Transition Container ===== */}
      {/* 🟢 CHANGED to 'flex-grow'
          This lets the <main> element expand to push the footer down,
          but it no longer tries to manage scrolling. */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.45, ease: "easeInOut" }}
            // 🔴 REMOVED 'min-h-[calc(100vh-8rem)]' and 'overflow-hidden'
            // This div should simply be a container for your page content.
            // Let the content define the height.
            className="w-full mx-auto"
          >
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/certifications" element={<Certifications />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* ===== Footer ===== */}
      <Footer />
    </div>
  );
}