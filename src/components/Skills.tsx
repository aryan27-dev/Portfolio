"use client";
import { motion } from "framer-motion";

const categories = [
  {
    title: "Languages",
    color: "from-orange-500 to-pink-500",
    borderColor: "border-orange-200",
    skills: [
      { name: "C++", level: 85, icon: "⚡" },
      { name: "Python", level: 80, icon: "🐍" },
      { name: "Java", level: 75, icon: "☕" },
    ],
  },
  {
    title: "Frontend & Frameworks",
    color: "from-cyan-500 to-blue-500",
    borderColor: "border-cyan-700/40",
    skills: [
      { name: "React", level: 85, icon: "⚛️" },
      { name: "Next.js", level: 80, icon: "▲" },
    ],
  },
  {
    title: "Backend & Runtime",
    color: "from-green-500 to-emerald-500",
    borderColor: "border-green-700/40",
    skills: [
      { name: "Node.js", level: 80, icon: "🟢" },
    ],
  },
  {
    title: "Databases",
    color: "from-orange-500 to-yellow-500",
    borderColor: "border-orange-700/40",
    skills: [
      { name: "MySQL", level: 82, icon: "🐬" },
      { name: "PostgreSQL", level: 75, icon: "🐘" },
    ],
  },
  {
    title: "CS Fundamentals",
    color: "from-pink-500 to-rose-500",
    borderColor: "border-pink-700/40",
    skills: [
      { name: "Data Structures", level: 88, icon: "🌳" },
      { name: "Algorithms", level: 85, icon: "🧮" },
    ],
  },
];

const techBadges = [
  "React", "Next.js", "Node.js", "TypeScript", "C++", "Python", "Java",
  "MySQL", "PostgreSQL", "DSA", "Git", "REST API", "Tailwind CSS",
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest text-orange-600 uppercase">
            Tech Stack
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-stone-900">
            Skills &amp;{" "}
            <span className="text-orange-600 ">
              Technologies
            </span>
          </h2>
        </motion.div>

        {/* Skill bars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: ci * 0.1, duration: 0.6 }}
              className={`p-6 rounded-2xl border ${cat.borderColor} bg-white shadow-sm border-stone-200 hover:bg-white/60 transition-all duration-300`}
            >
              <h3 className={`text-sm font-semibold uppercase tracking-wider mb-5 bg-gradient-to-r ${cat.color} `}>
                {cat.title}
              </h3>
              <div className="space-y-4">
                {cat.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-stone-600 flex items-center gap-2">
                        <span>{skill.icon}</span> {skill.name}
                      </span>
                      <span className="text-stone-700">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-700/80 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: ci * 0.1 + si * 0.1 + 0.3, duration: 0.9, ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${cat.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Badge cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {techBadges.map((badge, i) => (
            <motion.span
              key={badge}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
              className="px-4 py-2 rounded-full text-sm border border-stone-300 text-stone-700 hover:border-orange-200 hover:text-orange-600 hover:bg-orange-100 transition-all duration-200 cursor-default"
            >
              {badge}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
