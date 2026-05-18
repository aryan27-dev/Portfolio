"use client";
import { Mail } from "lucide-react";
import GithubIcon from "./GithubIcon";
import LinkedinIcon from "./LinkedinIcon";

export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-stone-300">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-stone-700">
        <div className="flex flex-col items-center sm:items-start gap-1">
          <span className="font-bold text-base text-orange-600 ">
            Aryan Waghmare
          </span>
          <span>Computer Engineering | PCCOER</span>
        </div>

        <p>
          &copy; {new Date().getFullYear()} Aryan Waghmare. Built with Next.js &amp;
          Tailwind CSS.
        </p>

        <div className="flex gap-4">
          {[
            { icon: <GithubIcon size={18} />, href: "https://github.com/aryan27-dev", label: "GitHub" },
            { icon: <LinkedinIcon size={18} />, href: "https://www.linkedin.com/in/aryan-waghmare-86a213261/", label: "LinkedIn" },
            { icon: <Mail size={18} />, href: "mailto:aryan.waghmare300@gmail.com", label: "Email" },
          ].map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="hover:text-orange-600 transition-colors"
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
