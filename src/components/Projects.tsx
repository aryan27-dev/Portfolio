"use client";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import GithubIcon from "./GithubIcon";

const projects = [
  {
    title: "Kuku's Apparel",
    description:
      "A modern e-commerce clothing store tailored for seamless user experience, featuring responsive product catalogs and cart management.",
    tags: ["React", "CSS", "Frontend", "E-Commerce"],
    color: "from-orange-500/20 to-amber-500/10",
    border: "border-orange-200/50",
    badge: "Web App",
    badgeColor: "bg-orange-100 text-orange-600",
    github: "https://github.com/aryan27-dev",
    live: "https://kukus-apparel.netlify.app",
  },
  {
    title: "Kadam Kate Snacks",
    description:
      "A fast and elegant digital storefront for a snacks business, offering dynamic menus and a smooth ordering showcase.",
    tags: ["React", "JavaScript", "UI/UX"],
    color: "from-amber-500/20 to-orange-500/10",
    border: "border-amber-200/50",
    badge: "Business UI",
    badgeColor: "bg-amber-100 text-amber-700",
    github: "https://github.com/aryan27-dev",
    live: "https://kadamkatesnacks.vercel.app/",
  },
  {
    title: "DevXConnect",
    description:
      "A platform for developers to connect, share projects, and collaborate. Includes user authentication, networking feeds, and developer interactions.",
    tags: ["Next.js", "Node.js", "Full Stack"],
    color: "from-stone-500/20 to-stone-400/10",
    border: "border-stone-200/50",
    badge: "Social Platform",
    badgeColor: "bg-stone-200 text-stone-700",
    github: "https://github.com/aryan27-dev",
    live: "https://devxconnect.netlify.app/home",
  },
  {
    title: "Student Management System",
    description:
      "A comprehensive backend system for managing student records, attendance, and grades, backed by PostgreSQL and role-based authentication.",
    tags: ["Node.js", "Express", "PostgreSQL"],
    color: "from-orange-400/20 to-stone-500/10",
    border: "border-orange-200/40",
    badge: "Backend",
    badgeColor: "bg-stone-200 text-stone-700",
    github: "https://github.com/aryan27-dev",
    live: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest text-orange-600 uppercase">
            Portfolio
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-stone-900">
            Featured{" "}
            <span className="text-orange-700 ">
              Projects
            </span>
          </h2>
          <p className="mt-4 text-stone-500 max-w-xl mx-auto text-sm">
            A selection of projects showcasing my full-stack development and
            problem-solving abilities.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`relative p-6 rounded-2xl border ${project.border} bg-gradient-to-br ${project.color} backdrop-blur-sm hover:-translate-y-1 transition-all duration-300 group`}
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-4">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${project.badgeColor}`}>
                  {project.badge}
                </span>
                <div className="flex gap-3 opacity-70 group-hover:opacity-100 transition-opacity">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-stone-500 hover:text-orange-600 transition-colors"
                    aria-label={`${project.title} GitHub`}
                  >
                    <GithubIcon size={18} />
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-stone-500 hover:text-amber-600 transition-colors"
                    aria-label={`${project.title} live demo`}
                  >
                    <ExternalLink size={18} />
                  </a>
                </div>
              </div>

              <h3 className="text-lg font-bold text-stone-900 mb-2">{project.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed mb-5">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-md bg-stone-200/80 text-stone-500 border border-stone-200/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
