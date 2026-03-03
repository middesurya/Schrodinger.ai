import { motion } from "motion/react";

const variants = {
  primary:
    "bg-gradient-to-r from-[var(--color-accent-cyan)] to-[var(--color-accent-purple)] text-[#0a0a0f] font-semibold shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)]",
  secondary:
    "border border-[var(--color-accent-cyan)]/50 text-[var(--color-accent-cyan)] hover:bg-[var(--color-accent-cyan)]/10 hover:border-[var(--color-accent-cyan)]",
  ghost:
    "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
};

const sizes = {
  sm: "px-4 py-2 text-sm rounded-lg",
  md: "px-6 py-3 text-base rounded-xl",
  lg: "px-8 py-4 text-lg rounded-xl",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
