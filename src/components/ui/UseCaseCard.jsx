import { motion } from "motion/react";

export default function UseCaseCard({ icon: Icon, title, description, tags }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -5 }}
      className="group relative bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-2xl p-8 overflow-hidden transition-all duration-300 hover:border-[var(--color-accent-purple)]/50 hover:shadow-[0_0_30px_rgba(123,47,247,0.1)]"
    >
      {/* Gradient accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--color-accent-cyan)] to-[var(--color-accent-purple)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--color-accent-purple)]/20 to-[var(--color-accent-magenta)]/20 flex items-center justify-center mb-5">
        <Icon className="w-7 h-7 text-[var(--color-accent-purple)]" />
      </div>
      <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-3">
        {title}
      </h3>
      <p className="text-[var(--color-text-secondary)] leading-relaxed mb-5">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="font-[JetBrains_Mono] text-xs px-3 py-1 rounded-full bg-[var(--color-accent-purple)]/10 text-[var(--color-accent-purple)] border border-[var(--color-accent-purple)]/20"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
