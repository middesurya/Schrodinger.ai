import { motion } from "motion/react";
import { fadeInLeft, fadeInRight } from "../../utils/animations";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        {/* Text */}
        <motion.div {...fadeInLeft} className="lg:w-1/2">
          <p className="font-[JetBrains_Mono] text-xs md:text-sm tracking-[0.2em] uppercase text-[var(--color-accent-cyan)] mb-4">
            About Schrödinger AI
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-text-primary)] mb-6">
            The Cat is Both
            <br />
            <span className="bg-gradient-to-r from-[var(--color-accent-cyan)] to-[var(--color-accent-purple)] bg-clip-text text-transparent">
              Alive and Dead
            </span>
          </h2>
          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-4">
            Inspired by the famous quantum thought experiment, Schrödinger AI
            embraces the principle that until you observe it, AI exists in all
            possible states simultaneously.
          </p>
          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-8">
            We build AI systems that explore every possibility — so when you
            need an answer, a prediction, or a creative solution, the wave
            function collapses into exactly the right outcome. No compromises,
            no limitations, just pure potential realized.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            {[
              { value: "10+", label: "AI Models" },
              { value: "99.9%", label: "Uptime" },
              { value: "<50ms", label: "Latency" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl md:text-3xl font-bold text-[var(--color-accent-cyan)]">
                  {stat.value}
                </p>
                <p className="text-sm text-[var(--color-text-muted)] mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Visual — animated quantum orb */}
        <motion.div
          {...fadeInRight}
          className="lg:w-1/2 flex items-center justify-center"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full border border-[var(--color-accent-cyan)]/20 animate-[spin_30s_linear_infinite]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[var(--color-accent-cyan)] shadow-[0_0_10px_var(--color-accent-cyan)]" />
            </div>
            {/* Middle ring */}
            <div className="absolute inset-8 rounded-full border border-[var(--color-accent-purple)]/30 animate-[spin_20s_linear_infinite_reverse]">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[var(--color-accent-purple)] shadow-[0_0_10px_var(--color-accent-purple)]" />
            </div>
            {/* Inner ring */}
            <div className="absolute inset-16 rounded-full border border-[var(--color-accent-magenta)]/20 animate-[spin_15s_linear_infinite]">
              <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--color-accent-magenta)] shadow-[0_0_10px_var(--color-accent-magenta)]" />
            </div>
            {/* Core glow */}
            <div className="absolute inset-24 rounded-full bg-gradient-to-br from-[var(--color-accent-cyan)]/10 via-[var(--color-accent-purple)]/20 to-[var(--color-accent-magenta)]/10 blur-xl" />
            <div className="absolute inset-28 rounded-full bg-gradient-to-br from-[var(--color-accent-cyan)]/20 to-[var(--color-accent-purple)]/20 blur-md" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
