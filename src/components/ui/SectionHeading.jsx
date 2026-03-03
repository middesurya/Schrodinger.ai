import { motion } from "motion/react";
import { fadeInUp } from "../../utils/animations";

export default function SectionHeading({
  overline,
  title,
  subtitle,
  align = "center",
}) {
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <motion.div {...fadeInUp} className={alignClass}>
      {overline && (
        <p className="font-[JetBrains_Mono] text-xs md:text-sm tracking-[0.2em] uppercase text-[var(--color-accent-cyan)] mb-4">
          {overline}
        </p>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-[var(--color-text-primary)] via-[var(--color-accent-cyan)] to-[var(--color-accent-purple)] bg-clip-text text-transparent">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base md:text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
