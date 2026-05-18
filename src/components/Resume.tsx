"use client";
import { motion } from "framer-motion";
import { Download, FileText, Eye } from "lucide-react";

export default function Resume() {
  return (
    <section id="resume" className="py-24 px-6 bg-slate-950/50">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold tracking-widest text-orange-600 uppercase">
            Resume
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-stone-900 mb-6">
            My{" "}
            <span className="text-orange-700 ">
              Resume
            </span>
          </h2>
          <p className="text-stone-500 mb-10 text-sm">
            Download or view my resume to learn more about my academic background,
            projects, and skills.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative rounded-2xl border border-orange-200 bg-gradient-to-br from-orange-500/10 to-amber-500/5 p-10 flex flex-col items-center"
        >
          {/* Glowing icon */}
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center mb-6 shadow-md shadow-orange-900/10">
            <FileText size={36} className="text-stone-900" />
          </div>

          <h3 className="text-xl font-bold text-stone-900 mb-1">Aryan Waghmare</h3>
          <p className="text-stone-500 text-sm mb-8">
            Computer Engineering Student | PCCOER
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {/* Download button — points to /resume/resume.pdf once uploaded */}
            <a
              href="/resume/resume.pdf"
              download="Aryan_Waghmare_Resume.pdf"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-all duration-300 shadow-md shadow-orange-900/10 hover:-translate-y-0.5"
            >
              <Download size={18} /> Download Resume
            </a>

            {/* View in browser */}
            <a
              href="/resume/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-orange-200 text-stone-600 hover:border-purple-400 hover:text-orange-600 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Eye size={18} /> View Online
            </a>
          </div>

          <p className="mt-6 text-xs text-stone-400">
            📄 Place your resume PDF at{" "}
            <code className="text-stone-500 bg-stone-200 px-1.5 py-0.5 rounded">
              /public/resume/resume.pdf
            </code>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
