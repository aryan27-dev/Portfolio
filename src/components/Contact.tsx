"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import GithubIcon from "./GithubIcon";
import LinkedinIcon from "./LinkedinIcon";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate form submission — wire up to a real backend / email service later
    setTimeout(() => setStatus("sent"), 1500);
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest text-orange-600 uppercase">
            Contact
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-stone-900">
            Get In{" "}
            <span className="text-orange-600 ">
              Touch
            </span>
          </h2>
          <p className="mt-4 text-stone-700 max-w-xl mx-auto text-sm">
            Whether you have a project in mind, want to collaborate, or just
            want to say hi — my inbox is always open!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {[
              {
                icon: <Mail size={20} className="text-orange-600" />,
                label: "Email",
                value: "aryan.waghmare300@gmail.com",
                href: "mailto:aryan.waghmare300@gmail.com",
              },
              {
                icon: <MapPin size={20} className="text-amber-600" />,
                label: "Location",
                value: "Pune, Maharashtra, India",
                href: null,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 p-5 rounded-2xl border border-stone-300 bg-white shadow-sm border-stone-200 hover:border-orange-200 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-stone-700 uppercase tracking-wider mb-1">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a href={item.href} className="text-stone-600 hover:text-orange-600 transition-colors text-sm">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-stone-600 text-sm">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="p-5 rounded-2xl border border-stone-300 bg-white shadow-sm border-stone-200">
              <p className="text-xs text-stone-700 uppercase tracking-wider mb-4">
                Find me on
              </p>
              <div className="flex gap-4">
                {[
                  { icon: <GithubIcon size={20} />, href: "https://github.com/aryan27-dev", label: "GitHub" },
                  { icon: <LinkedinIcon size={20} />, href: "https://www.linkedin.com/in/aryan-waghmare-86a213261/", label: "LinkedIn" },
                ].map(({ icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl border border-stone-300 text-stone-700 hover:border-purple-500 hover:text-orange-600 hover:bg-orange-100 transition-all duration-200 text-sm"
                  >
                    {icon} {label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            {[
              { id: "name", label: "Name", type: "text", placeholder: "Aryan Waghmare" },
              { id: "email", label: "Email", type: "email", placeholder: "aryan.waghmare300@gmail.com" },
            ].map((field) => (
              <div key={field.id}>
                <label htmlFor={field.id} className="block text-sm text-stone-700 mb-1.5">
                  {field.label}
                </label>
                <input
                  id={field.id}
                  name={field.id}
                  type={field.type}
                  required
                  placeholder={field.placeholder}
                  value={form[field.id as "name" | "email"]}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white shadow-sm border-stone-200 border border-stone-300 text-stone-600 placeholder:text-stone-600 focus:outline-none focus:border-orange-200 focus:ring-1 focus:ring-purple-500/30 transition-colors text-sm"
                />
              </div>
            ))}

            <div>
              <label htmlFor="message" className="block text-sm text-stone-700 mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Hey Aryan, I'd love to discuss..."
                value={form.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-white shadow-sm border-stone-200 border border-stone-300 text-stone-600 placeholder:text-stone-600 focus:outline-none focus:border-orange-200 focus:ring-1 focus:ring-purple-500/30 transition-colors text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status !== "idle"}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed shadow-md shadow-orange-900/10"
            >
              {status === "idle" && (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
              {status === "sending" && "Sending..."}
              {status === "sent" && "✓ Message Sent!"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
