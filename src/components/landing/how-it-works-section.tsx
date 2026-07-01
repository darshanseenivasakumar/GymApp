"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    step: "01",
    title: "Create Your Profile",
    description:
      "Set your fitness goals, experience level, and body metrics. Our AI customizes everything to you from day one.",
    visual: "🎯",
  },
  {
    step: "02",
    title: "Get Your Plan",
    description:
      "Receive an AI-generated workout and nutrition plan tailored to your schedule, equipment, and goals.",
    visual: "🤖",
  },
  {
    step: "03",
    title: "Track Everything",
    description:
      "Log workouts, meals, and body measurements. Watch your stats improve in real-time with beautiful charts.",
    visual: "📊",
  },
  {
    step: "04",
    title: "Crush Your Goals",
    description:
      "Break personal records, earn badges, climb leaderboards, and celebrate every milestone on your journey.",
    visual: "🏆",
  },
];

export function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-brand-400 tracking-wider uppercase mb-3 block">
            Simple Process
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Get started in minutes
          </h2>
          <p className="text-lg text-muted-foreground">
            From signup to your first tracked workout in under 5 minutes.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector line */}
          <div className="absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent hidden md:block" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Step number bubble */}
                <div className="relative z-10 mb-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-500/40 bg-brand-500/10 shadow-brand text-2xl">
                    {step.visual}
                  </div>
                  <div className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-brand text-xs font-bold text-white shadow-brand">
                    {step.step}
                  </div>
                </div>

                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
