import { useState } from "react";
import { motion } from "motion/react";
import { scaleIn } from "../../utils/animations";
import Button from "../ui/Button";
import GlowEffect from "../ui/GlowEffect";

export default function CTASection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <GlowEffect color="cyan" size={400} className="top-0 left-[10%]" />
      <GlowEffect color="purple" size={350} className="bottom-0 right-[10%]" />

      <motion.div
        {...scaleIn}
        className="relative z-10 max-w-4xl mx-auto text-center bg-gradient-to-br from-[var(--color-accent-purple)]/10 to-[var(--color-accent-cyan)]/10 rounded-3xl border border-[var(--color-border)] p-10 md:p-16"
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-text-primary)] mb-4">
          Ready to Observe
          <br />
          <span className="bg-gradient-to-r from-[var(--color-accent-cyan)] to-[var(--color-accent-purple)] bg-clip-text text-transparent">
            the Future?
          </span>
        </h2>
        <p className="text-[var(--color-text-secondary)] text-lg mb-8 max-w-xl mx-auto">
          Join the waitlist and be the first to experience AI in superposition.
          The wave function is about to collapse.
        </p>

        {submitted ? (
          <motion.p
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[var(--color-accent-cyan)] font-semibold text-lg"
          >
            You're on the list! We'll be in touch soon.
          </motion.p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-5 py-3 rounded-xl bg-[var(--color-bg-primary)] border border-[var(--color-border)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent-cyan)] focus:ring-1 focus:ring-[var(--color-accent-cyan)]/50 transition-all duration-200"
            />
            <Button type="submit" variant="primary" size="md">
              Join Waitlist
            </Button>
          </form>
        )}
      </motion.div>
    </section>
  );
}
