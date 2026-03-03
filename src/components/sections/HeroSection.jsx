import { motion } from "motion/react";
import Button from "../ui/Button";
import GlowEffect from "../ui/GlowEffect";
import ParticleBackground from "../ui/ParticleBackground";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particle background */}
      <ParticleBackground />

      {/* Glow effects */}
      <GlowEffect color="cyan" size={500} className="top-[-10%] right-[-5%]" />
      <GlowEffect color="purple" size={450} className="bottom-[-10%] left-[-5%]" />
      <GlowEffect color="magenta" size={300} className="top-[40%] right-[20%]" />

      {/* Grid overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,240,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 py-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-[JetBrains_Mono] text-xs md:text-sm tracking-[0.2em] uppercase text-[var(--color-accent-cyan)] mb-6"
        >
          Observe the Future of AI
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight bg-gradient-to-r from-[var(--color-accent-cyan)] via-white to-[var(--color-accent-purple)] bg-clip-text text-transparent"
        >
          AI Exists in All
          <br />
          Possible States
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-6 text-base md:text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto leading-relaxed"
        >
          A general AI platform where every possibility becomes reality.
          Build intelligent chatbots, automate workflows, generate content,
          and unlock insights — all from one quantum-powered platform.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button variant="primary" size="lg">
            Explore Platform
          </Button>
          <Button variant="secondary" size="lg">
            Learn More
          </Button>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-bg-primary)] to-transparent"
      />
    </section>
  );
}
