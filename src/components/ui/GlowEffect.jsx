import { motion } from "motion/react";

export default function GlowEffect({
  color = "cyan",
  size = 400,
  className = "",
}) {
  const colors = {
    cyan: "from-[var(--color-accent-cyan)]/20 to-transparent",
    purple: "from-[var(--color-accent-purple)]/20 to-transparent",
    magenta: "from-[var(--color-accent-magenta)]/15 to-transparent",
  };

  return (
    <motion.div
      aria-hidden="true"
      animate={{ y: [0, -15, 0] }}
      transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      className={`absolute rounded-full bg-radial ${colors[color]} blur-[100px] pointer-events-none ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
