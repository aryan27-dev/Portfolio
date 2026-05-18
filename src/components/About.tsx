"use client";
import { motion } from "framer-motion";
import { GraduationCap, Code2, Database, Brain } from "lucide-react";

const highlights = [
  {
    icon: <GraduationCap size={22} className="text-orange-600" />,
    title: "Education",
    desc: "B.E. Computer Engineering, 3rd Year — PCCOER, Pune",
  },
  {
    icon: <Code2 size={22} className="text-amber-600" />,
    title: "Development",
    desc: "Full-stack development with React, Next.js & Node.js",
  },
  {
    icon: <Database size={22} className="text-rose-600" />,
    title: "Databases",
    desc: "Proficient in MySQL and PostgreSQL for data management",
  },
  {
    icon: <Brain size={22} className="text-green-400" />,
    title: "Problem Solving",
    desc: "Strong DSA fundamentals with C++, Python & Java",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest text-orange-600 uppercase">
            About Me
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-stone-900">
            Passionate Developer &amp;{" "}
            <span className="text-orange-600 ">
              Problem Solver
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text block */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-stone-700 text-base leading-relaxed mb-5">
              I&apos;m Aryan Waghmare, a 3rd-year Computer Engineering student at{" "}
              <span className="text-orange-600 font-medium">
                Pimpri Chinchwad College of Engineering and Research (PCCOER)
              </span>
              . I&apos;m passionate about building impactful web applications and
              solving complex algorithmic problems.
            </p>
            <p className="text-stone-700 text-base leading-relaxed mb-5">
              My journey in tech spans full-stack development with modern
              frameworks like{" "}
              <span className="text-amber-600 font-medium">React, Next.js, and Node.js</span>,
              alongside solid database skills with{" "}
              <span className="text-amber-600 font-medium">MySQL and PostgreSQL</span>.
            </p>
            <p className="text-stone-700 text-base leading-relaxed">
              When I&apos;m not coding, I&apos;m sharpening my{" "}
              <span className="text-rose-600 font-medium">
                Data Structures &amp; Algorithms
              </span>{" "}
              skills to ace competitive programming challenges and technical
              interviews.
            </p>
          </motion.div>

          {/* Highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="p-5 rounded-2xl border border-stone-300 bg-white shadow-sm border-stone-200 hover:border-orange-200 hover:bg-white/50 transition-all duration-300 group"
              >
                <div className="mb-3 w-10 h-10 rounded-xl bg-white group-hover:bg-slate-700 flex items-center justify-center transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-stone-900 font-semibold mb-1">{item.title}</h3>
                <p className="text-stone-700 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
