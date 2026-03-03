import { motion } from "motion/react";

export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -5 }}
      className="group bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-2xl p-8 transition-all duration-300 hover:border-[var(--color-accent-cyan)]/50 hover:shadow-[0_0_30px_rgba(0,240,255,0.1)]"
    >
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-accent-cyan)]/20 to-[var(--color-accent-purple)]/20 flex items-center justify-center mb-5 group-hover:from-[var(--color-accent-cyan)]/30 group-hover:to-[var(--color-accent-purple)]/30 transition-all duration-300">
        <Icon className="w-6 h-6 text-[var(--color-accent-cyan)]" />
      </div>
      <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-3">
        {title}
      </h3>
      <p className="text-[var(--color-text-secondary)] leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
