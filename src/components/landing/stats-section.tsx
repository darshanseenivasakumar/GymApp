"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import CountUp from "react-countup";

const stats = [
  { value: 2400000, suffix: "+", label: "Active Members", prefix: "" },
  { value: 50000, suffix: "+", label: "Workouts Logged Daily", prefix: "" },
  { value: 98, suffix: "%", label: "Member Satisfaction", prefix: "" },
  { value: 500, suffix: "+", label: "Gym Partners", prefix: "" },
];

function AnimatedStat({ value, suffix, prefix, label, index }: {
  value: number; suffix: string; prefix: string; label: string; index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-bold font-mono tabular-nums text-gradient-brand mb-2">
        {prefix}
        {isInView ? (
          <CountUp
            end={value}
            duration={2.5}
            separator=","
            delay={0.2}
          />
        ) : (
          "0"
        )}
        {suffix}
      </div>
      <div className="text-sm text-muted-foreground font-medium">{label}</div>
    </motion.div>
  );
}

export function StatsSection() {
  return (
    <section className="relative py-16 border-y border-border/50 bg-gradient-to-b from-transparent via-brand-950/5 to-transparent">
      <div className="section-container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <AnimatedStat key={stat.label} {...stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
