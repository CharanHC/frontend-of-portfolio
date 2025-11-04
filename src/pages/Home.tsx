import React, { useEffect, useState } from "react";
// Using <a> tags instead of <Link> since this is a self-contained single file
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code, Star, Briefcase, ArrowRight, Download, Mail, User } from "lucide-react";

// Placeholder for the profile image (cannot import local assets)
// Using a placeholder that fits the dark theme
const PROFILE_IMAGE_URL = "src/assets/images/charan-profile.jpeg";
const FALLBACK_ICON = User;

// ===== BIO TEXT (Updated to use JSX for cleaner formatting and styling) =====
const BIO_TEXT_HTML = (
    <>
        I'm a Computer Science graduate from <strong className="text-cyan-300">Visvesvaraya Technological University (VTU)</strong> with a strong foundation in
        <strong className="text-cyan-300"> software development</strong>, <strong className="text-cyan-300">web technologies</strong>, and <strong className="text-cyan-300">AI & Machine Learning</strong>.
        Skilled in <strong className="text-cyan-300">Java</strong>, <strong className="text-cyan-300">React.js, Python</strong>, <strong className="text-cyan-300">Node.js</strong>, <strong className="text-cyan-300">MySQL</strong>, and <strong className="text-cyan-300">C</strong>,
        with hands-on internship experience in <strong className="text-cyan-300">full-stack web development</strong> and <strong className="text-cyan-300">AI/ML projects</strong>.
        Passionate about building <strong className="text-cyan-300">scalable, intelligent, and impactful software solutions</strong> that blend performance, innovation,
        and user experience. Currently seeking a <strong className="text-cyan-300">Software Engineer</strong> or <strong className="text-cyan-300">Full Stack Developer</strong> role
        where I can apply my expertise in <strong className="text-cyan-300">AI-driven applications</strong> and contribute to growth-oriented projects
        within a dynamic development team.
    </>
);

// ===== STATS, SKILLS, HIGHLIGHTS (Kept the original data structure) =====
const STATS = [
    { value: 4, label: "Internships", icon: Briefcase, suffix: "+" },
    { value: 12, label: "Projects", icon: Code, suffix: "" },
    { value: 8.04, label: "CGPA (VTU)", icon: Star, suffix: "" },
];

const SKILLS = [
    { name: "Full Stack Development", level: 90 },
    { name: "Frontend (React.js)", level: 90 },
    { name: "AI & Machine Learning", level: 85 },
    { name: "Backend (Node.js & Java)", level: 90 },
];

// ===== COUNTER HOOK (Refined for a single, controlled animation) =====
const useCounter = (target: number, isVisible: boolean, duration: number = 2500) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isVisible) {
            setCount(0);
            return;
        }

        let startTime: number;
        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const current = target * progress;

            // Handle decimal for CGPA, integer for others
            const displayValue = target > 1 && target < 10 ? current.toFixed(2) : Math.floor(current);
            setCount(Number(displayValue));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        const animationFrameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrameId);
    }, [target, isVisible, duration]);

    return count;
};

// ===== ANIMATIONS (Refined for a smoother, professional look) =====
const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};
const floatVariants = {
    animate: { y: ["-2%", "2%", "-2%"], transition: { duration: 5, repeat: Infinity, ease: "easeInOut" } },
};
const glowVariants = {
    animate: {
        boxShadow: [
            "0 0 20px rgba(59, 130, 246, 0.2)",
            "0 0 35px rgba(6, 182, 212, 0.4)",
            "0 0 20px rgba(59, 130, 246, 0.2)",
        ],
        transition: { duration: 4, repeat: Infinity, ease: "easeInOut" },
    },
};

// ===== COMPONENTS =====

/**
 * Renders the main introductory text and headline.
 */
const BioSection = () => (
    <motion.div variants={itemVariants}>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-4 leading-tight">
            <span className="text-gray-100 block">
                Hi, I’m
            </span>
            <motion.span
                initial={{ scale: 0.8, x: -20, opacity: 0 }}
                animate={{ scale: 1, x: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 150, delay: 0.2 }}
                className="inline-block bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-500 bg-clip-text text-transparent"
            >
                Charan H C
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="inline-block ml-3 text-cyan-400 text-6xl md:text-7xl lg:text-8xl"
              role="img"
              aria-label="waving hand"
            >
              👋
            </motion.span>
        </h1>

        <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl font-light mb-6 text-gray-300"
        >
            A dedicated <span className="font-semibold text-cyan-300">Software Engineer</span> crafting innovative digital experiences powered by{" "}
            <span className="font-semibold text-blue-300">AI & Full Stack Development</span>.
        </motion.p>

        <div className="text-lg mb-8 text-gray-400 leading-relaxed">
            {BIO_TEXT_HTML}
        </div>
    </motion.div>
);

/**
 * Renders the animated statistical highlights.
 */
const StatsSection = ({ inView }) => {
    return (
        <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 md:gap-6">
            {STATS.map((stat, index) => {
                const Icon = stat.icon;
                const count = useCounter(stat.value, inView);
                // Ensure CGPA is formatted correctly
                const displayValue = stat.label.includes("CGPA") ? count.toFixed(2) : `${Math.floor(count)}${stat.suffix}`;

                return (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                        className="relative group p-4 sm:p-6 bg-slate-800/60 rounded-xl shadow-xl border border-slate-700/50 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/50 hover:bg-slate-700/70"
                        whileHover={{ y: -4 }}
                    >
                        <div className="text-center">
                            <Icon size={28} className="mx-auto mb-2 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                            <div className="text-2xl md:text-3xl font-bold text-cyan-300">
                                {displayValue}
                            </div>
                            <div className="text-xs sm:text-sm text-gray-400 font-medium mt-0.5">{stat.label}</div>
                        </div>
                    </motion.div>
                );
            })}
        </motion.div>
    );
};

/**
 * Renders the skill bars inside the profile card.
 */
const SkillBars = ({ inView }) => (
    <div className="mt-6 space-y-4">
        {SKILLS.slice(0, 4).map((skill, index) => (
            <div key={skill.name}>
                <div className="flex justify-between text-xs font-medium text-gray-300 mb-1">
                    <span className="text-slate-200">{skill.name}</span>
                    <span className="text-cyan-300">{skill.level}%</span>
                </div>
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ delay: index * 0.2 + 0.8, duration: 1.2, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
                    />
                </div>
            </div>
        ))}
    </div>
);


/**
 * Renders the main component structure.
 */
export default function App() {
    // Renamed from Home to App as per React/Single-file mandate conventions
    const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });
    const [imageError, setImageError] = useState(false);
    const ProfileFallbackIcon = FALLBACK_ICON;

    return (
        <section
            ref={ref}
            className="relative py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-slate-900 text-gray-200 min-h-screen font-sans overflow-hidden"
        >
            {/* Background Glow Effect */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob-one"></div>
                <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob-two"></div>
            </div>

            {/* Animation Keyframes (CSS required for the blob effect) */}
            <style jsx="true">{`
                @keyframes blob-one {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                }
                @keyframes blob-two {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    33% { transform: translate(-30px, 50px) scale(0.9); }
                    66% { transform: translate(40px, -30px) scale(1.15); }
                }
                .animate-blob-one { animation: blob-one 10s infinite; }
                .animate-blob-two { animation: blob-two 12s infinite reverse; }
            `}</style>

            <div className="max-w-7xl mx-auto w-full relative z-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid lg:grid-cols-12 gap-12 items-start"
                >
                    {/* LEFT SIDE - Bio, Buttons, Stats (Col Span 7) */}
                    <div className="lg:col-span-7 space-y-10">
                        <BioSection />

                        {/* Action Buttons */}
                        <motion.div
                            variants={itemVariants}
                            className="flex flex-col sm:flex-row gap-4 mb-8"
                        >
                            <a
                                href="/contact" // Placeholder link
                                className="group flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold tracking-wide px-8 py-4 rounded-xl shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/40 transform transition-all duration-300 hover:scale-[1.02]"
                            >
                                <Mail size={20} className="transition-transform group-hover:-translate-y-0.5" />
                                Get In Touch
                                <ArrowRight
                                    size={20}
                                    className="group-hover:translate-x-1 transition-transform"
                                />
                            </a>
                            <a
                                href="/resume.pdf" // Placeholder download link
                                download="Charan_HC_Resume.pdf"
                                className="group flex items-center justify-center gap-3 px-8 py-4 rounded-xl border-2 border-cyan-400 text-cyan-400 font-semibold tracking-wide hover:bg-cyan-400 hover:text-slate-900 transform transition-all duration-300 shadow-lg shadow-transparent hover:shadow-cyan-400/20 hover:scale-[1.02]"
                            >
                                <Download size={20} className="transition-transform group-hover:scale-105" />
                                Download Resume
                            </a>
                        </motion.div>

                        {/* Stats Section */}
                        <StatsSection inView={inView} />
                    </div>

                    {/* RIGHT SIDE - Floating Glass Card (Col Span 5) */}
                    <div className="lg:col-span-5 flex justify-center lg:justify-end mt-12 lg:mt-0">
                        <motion.div
                            variants={floatVariants}
                            animate="animate"
                            className="w-full max-w-sm relative"
                        >
                            <motion.div
                                variants={glowVariants}
                                animate="animate"
                                className="relative w-full rounded-3xl bg-slate-800/60 backdrop-blur-lg border border-slate-700/50 shadow-2xl shadow-cyan-900/40 overflow-hidden p-8"
                            >
                                {/* Subtle internal gradient for depth */}
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 to-transparent pointer-events-none"></div>

                                <div className="relative z-10 text-center">
                                    {/* Profile Image / Fallback */}
                                    <motion.div
                                        initial={{ scale: 0, rotate: 180 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
                                        whileHover={{ scale: 1.05, rotate: 2 }}
                                        className="w-36 h-36 mx-auto rounded-full overflow-hidden shadow-2xl ring-4 ring-cyan-500/50 mb-6 transition-all"
                                    >
                                        {!imageError ? (
                                            <img
                                                src={PROFILE_IMAGE_URL}
                                                alt="Charan H C Profile"
                                                className="w-full h-full object-cover transition-opacity duration-500"
                                                onError={() => setImageError(true)}
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-slate-700 text-cyan-400">
                                                <ProfileFallbackIcon size={64} />
                                            </div>
                                        )}
                                    </motion.div>

                                    <h3
                                        className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 bg-clip-text text-transparent"
                                    >
                                        Charan H C
                                    </h3>
                                    <p className="text-sm font-medium text-blue-300 mb-6">
                                        AI & Full Stack Developer
                                    </p>

                                    {/* Skill Bars */}
                                    <SkillBars inView={inView} />

                                    {/* Contact Quick Link */}
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
