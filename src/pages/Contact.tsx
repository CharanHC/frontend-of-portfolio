// --- Updated line 30 ---
const API_URL = "https://backend-of-portfolio-k0kf.onrender.com/api/contact";
// -----------------------

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin } from "lucide-react";

type Form = { name: string; email: string; message: string };

const CONTACT_INFO = [
  {
    icon: Mail,
    label: "Email",
    value: "cc2380004@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=cc2380004@gmail.com",
    external: true,
  },
  { icon: Phone, label: "Phone", value: "+91 89712 03384", href: "tel:+918971203384" },
  { icon: Github, label: "GitHub", value: "github.com/CharanHC", href: "https://github.com/CharanHC", external: true },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/charan-h-c",
    href: "https://www.linkedin.com/in/charan-hc-619093359/",
    external: true,
  },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };
const linkVariants = { hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } };
const formVariants = { hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } };


export default function Contact() {
  const [form, setForm] = useState<Form>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // API_URL HAS BEEN UPDATED FOR DEPLOYMENT
  const API_URL = "https://backend-of-portfolio-k0kf.onrender.com/api/contact";

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Email is invalid";
    if (!form.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setStatus("sending");

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      let data = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (res.ok && (data as any).success === true) {
        console.log("✅ Backend confirmed message sent");
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        console.error("❌ Backend error response:", data);
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch (err: any) {
      console.error("❌ Network/Server error:", err);
      // Specifically check for fetch error type to provide better user feedback
      if (err.message.includes('Failed to fetch')) {
         console.error("The server is likely not running or the URL is incorrect.");
      }
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section
      // Updated class to match Projects: py-20, px-6 md:px-10 lg:px-16
      className="py-20 px-6 md:px-10 lg:px-16 bg-slate-900 text-gray-200 min-h-screen flex flex-col items-center justify-center"
      aria-labelledby="contact-heading"
    >
      {/* Autofill fix style block */}
      <style>
        {`
          input:-webkit-autofill,
          input:-webkit-autofill:hover,
          input:-webkit-autofill:focus,
          input:-webkit-autofill:active {
            -webkit-text-fill-color: #e2e8f0 !important; /* text-gray-200 */
            -webkit-box-shadow: 0 0 0 30px #334155 inset !important; /* bg-slate-700 */
            background-color: #334155 !important; /* bg-slate-700 */
          }
        `}
      </style>

      <div className="max-w-6xl w-full">
        {/* HEADER: Consistent Heading Size and Style */}
        <motion.h2
          id="contact-heading"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-center mb-12 bg-gradient-to-r from-indigo-400 to-teal-400 bg-clip-text text-transparent"
        >
          Ready to Launch a Project?
        </motion.h2>

        {/* SUB-HEADING */}
        <motion.p
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mb-8 text-center text-gray-300 text-lg leading-relaxed"
        >
          You can reach me directly or send a message below to start the conversation.
        </motion.p>
        
        {/* GRID — keeps both cards visible together */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          {/* CONTACT LINKS */}
          <motion.div
            variants={itemVariants}
            className="p-6 bg-slate-800 rounded-xl shadow-md border border-slate-700 flex flex-col" 
          >
            {/* Direct Contact Heading */}
            <h3 className="text-xl font-semibold bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-400 bg-clip-text text-transparent w-full text-center mb-6">
                Direct Contact
            </h3>
            <div className="space-y-3">
              {CONTACT_INFO.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <motion.a
                    key={contact.label}
                    href={contact.href}
                    target={contact.external ? "_blank" : "_self"}
                    rel={contact.external ? "noopener noreferrer" : undefined}
                    variants={linkVariants}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-slate-700 hover:bg-gradient-to-r hover:from-cyan-400 hover:via-sky-400 hover:to-teal-400 transition-all duration-200 group"
                  >
                    <Icon
                      size={20}
                      className="text-white group-hover:scale-110 transition-transform"
                    />
                    <div>
                      <div className="text-sm font-medium text-white">
                        {contact.label}
                      </div>
                      <div className="text-white">{contact.value}</div>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* CONTACT FORM */}
          <motion.form
            onSubmit={handleSubmit}
            variants={formVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="p-6 bg-slate-800 rounded-xl shadow-md border border-slate-700 space-y-6 flex flex-col"
            noValidate
          >
             {/* Contact Form Heading */}
             <h3 className="text-xl font-semibold bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-400 bg-clip-text text-transparent w-full text-center mb-6">
                Contact Form
            </h3>
            
            {/* Added 'flex-grow' to push button to bottom */}
            <div className="space-y-4 flex-grow">
              {["name", "email", "message"].map((field) => (
                <div key={field}>
                  <label
                    htmlFor={field}
                    className="block text-sm font-medium mb-1 text-gray-200"
                  >
                    {field.charAt(0).toUpperCase() + field.slice(1)} *
                  </label>
                  {field !== "message" ? (
                    <input
                      id={field}
                      name={field}
                      type={field === "email" ? "email" : "text"}
                      required
                      value={form[field as keyof Form]}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 bg-slate-700 border-slate-600 text-gray-200 placeholder-gray-400 ${
                        errors[field] ? "border-red-500 focus:ring-red-500" : ""
                      }`}
                      placeholder={`Enter your ${field}`}
                    />
                  ) : (
                    <textarea
                      id={field}
                      name={field}
                      required
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 bg-slate-700 border-slate-600 text-gray-200 placeholder-gray-400"
                      placeholder="Tell me about your project or opportunity..."
                    />
                  )}
                  {errors[field] && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors[field]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* SUBMIT BUTTON: "Let's Connect" */}
            <motion.button
              type="submit"
              disabled={status === "sending"}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                status === "sending"
                  ? "bg-gray-600 cursor-not-allowed"
                  : "bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-400 hover:from-cyan-500 hover:to-teal-500"
              } text-white shadow-lg`}
            >
              {status === "sending" && (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                />
              )}
              {status === "sending" ? "Sending..." : "Let's Connect"}
            </motion.button>

            {/* STATUS MESSAGE */}
            {status !== "idle" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-3 rounded-lg text-center text-sm font-medium ${
                  status === "sent"
                    ? "bg-green-900/20 border border-green-800 text-green-300"
                    : status === "error"
                    ? "bg-red-900/20 border border-red-800 text-red-300"
                    : ""
                }`}
              >
                {status === "sent"
                  ? "✅ Message sent successfully! I’ll get back to you soon."
                  : status === "error"
                  ? "❌ Failed to send. Please ensure your Express server is running and accessible."
                  : ""}
              </motion.div>
            )}
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}