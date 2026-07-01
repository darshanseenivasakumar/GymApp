"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Marcus Thompson",
    role: "Competitive Powerlifter",
    avatar: "MT",
    avatarColor: "from-brand-500 to-brand-700",
    rating: 5,
    text: "FitForge completely changed how I track my training. The PR detection is instant, the volume charts are insightful, and the AI coach caught a plateau I didn't even notice. It's like having a data scientist in my gym bag.",
  },
  {
    name: "Sarah Chen",
    role: "Certified Personal Trainer",
    avatar: "SC",
    avatarColor: "from-cyan-500 to-teal-700",
    rating: 5,
    text: "Managing 30+ clients used to be chaotic. Now I assign workouts, track their progress, and message them all from one dashboard. My clients love it and my business has grown 40% since switching.",
  },
  {
    name: "James Rodriguez",
    role: "Gym Owner, IronCore Fitness",
    avatar: "JR",
    avatarColor: "from-orange-500 to-red-700",
    rating: 5,
    text: "The gym management dashboard is phenomenal. Real-time attendance, member analytics, revenue reports — everything I need to run my gym is right there. Our member retention went up 25% in 3 months.",
  },
  {
    name: "Priya Patel",
    role: "Nutritionist",
    avatar: "PP",
    avatarColor: "from-green-500 to-emerald-700",
    rating: 5,
    text: "The nutrition tracking is incredibly detailed. My clients can log meals with barcode scanning, I can assign custom meal plans, and I can see their macro adherence in real time. This is the future of nutrition coaching.",
  },
  {
    name: "Alex Kim",
    role: "CrossFit Athlete",
    avatar: "AK",
    avatarColor: "from-violet-500 to-purple-700",
    rating: 5,
    text: "I've tried every fitness app out there. FitForge is the only one that handles CrossFit workouts properly — AMRAPs, for time, every modality. The social feed motivates me to push harder every day.",
  },
  {
    name: "Emma Wilson",
    role: "Fitness Enthusiast",
    avatar: "EW",
    avatarColor: "from-pink-500 to-rose-700",
    rating: 5,
    text: "The gamification is addictive in the best way. I've hit my streak of 90 days, earned 15 badges, and I'm in the top 100 on the weekly leaderboard. It actually makes me excited to work out every morning.",
  },
];

export function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-brand-400 tracking-wider uppercase mb-3 block">
            Trusted by Athletes
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Real results, real people
          </h2>
          <p className="text-lg text-muted-foreground">
            Join over 2.4 million members who&apos;ve transformed their fitness with FitForge.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative rounded-2xl border border-border/60 bg-card/60 p-6 hover:border-border hover:shadow-glass-sm transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${t.avatarColor} text-white text-sm font-bold`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>

              {/* Decorative quote mark */}
              <div className="absolute top-4 right-5 text-5xl text-brand-500/10 font-serif leading-none select-none">
                &ldquo;
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
