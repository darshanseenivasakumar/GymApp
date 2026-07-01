"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, TrendingUp, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const floatingStats = [
  { label: "Workouts today", value: "12,847", icon: Zap, color: "text-brand-400" },
  { label: "Active members", value: "2.4M+", icon: Users, color: "text-neon-cyan" },
  { label: "PRs broken", value: "3,291", icon: TrendingUp, color: "text-neon-green" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background gradient mesh */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-brand-600/20 blur-[120px]" />
        <div className="absolute top-1/3 right-1/4 h-96 w-96 rounded-full bg-neon-cyan/10 blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/3 h-64 w-64 rounded-full bg-brand-500/15 blur-[100px]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="section-container pt-24 pb-16">
        <div className="flex flex-col items-center text-center gap-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge
              variant="outline"
              className="gap-2 px-4 py-1.5 text-sm font-medium border-brand-500/40 bg-brand-500/10 text-brand-300"
            >
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Fitness Platform
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4 max-w-4xl"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05]">
              Your Complete{" "}
              <span className="text-gradient-brand">Fitness</span>
              <br />
              Ecosystem
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Track workouts, nutrition, and body metrics. Get AI coaching. Connect with
              trainers. Manage your gym. Everything you need to reach your peak — in one
              premium platform.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Button
              size="lg"
              asChild
              className="bg-gradient-brand hover:opacity-90 text-white shadow-brand-lg border-0 h-12 px-8 text-base font-semibold"
            >
              <Link href="/auth/signup">
                Start for Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 text-base font-semibold border-border/60 hover:bg-accent/10 gap-2"
            >
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground/10">
                <Play className="h-3 w-3 fill-current ml-0.5" />
              </div>
              Watch Demo
            </Button>
          </motion.div>

          {/* Social proof */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-sm text-muted-foreground"
          >
            No credit card required · Free 14-day trial · Cancel anytime
          </motion.p>

          {/* Floating stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-3 mt-4"
          >
            {floatingStats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm px-4 py-3 shadow-glass-sm"
              >
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-current/10 ${stat.color}`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
                <div className="text-left">
                  <div className={`font-mono text-sm font-bold tabular-nums ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Dashboard preview image */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="relative w-full max-w-5xl mt-8"
          >
            {/* Glow behind screenshot */}
            <div className="absolute -inset-4 rounded-3xl bg-brand-500/20 blur-2xl" />
            <div className="relative rounded-2xl border border-border/40 bg-card/80 overflow-hidden shadow-glass p-2">
              <DashboardMockup />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Inline dashboard mockup (SVG-based, no external deps)
function DashboardMockup() {
  return (
    <div className="rounded-xl bg-background/90 overflow-hidden">
      {/* Mock browser chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50 bg-card/50">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red-500/60" />
          <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
          <div className="h-3 w-3 rounded-full bg-green-500/60" />
        </div>
        <div className="flex-1 mx-4 h-5 rounded-md bg-muted/50 flex items-center px-3">
          <span className="text-xs text-muted-foreground">fitforge.app/dashboard</span>
        </div>
      </div>

      {/* Mock dashboard layout */}
      <div className="flex h-80 md:h-[420px]">
        {/* Sidebar */}
        <div className="w-16 md:w-52 border-r border-border/50 bg-sidebar p-3 space-y-1 shrink-0">
          {[
            { icon: "⚡", label: "Dashboard", active: true },
            { icon: "💪", label: "Workouts" },
            { icon: "🥗", label: "Nutrition" },
            { icon: "📊", label: "Progress" },
            { icon: "🤖", label: "AI Coach" },
            { icon: "👥", label: "Social" },
          ].map((item) => (
            <div
              key={item.label}
              className={`flex items-center gap-3 rounded-lg px-2 py-1.5 text-xs font-medium cursor-pointer transition-colors
                ${item.active
                  ? "bg-brand-500/20 text-brand-300"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/10"
                }`}
            >
              <span className="text-base">{item.icon}</span>
              <span className="hidden md:block">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex-1 p-4 overflow-hidden space-y-3">
          {/* Header row */}
          <div className="flex items-center justify-between">
            <div>
              <div className="h-4 w-36 rounded bg-foreground/10 mb-1" />
              <div className="h-3 w-24 rounded bg-muted" />
            </div>
            <div className="h-8 w-28 rounded-lg bg-brand-500/30" />
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[
              { label: "Calories", val: "2,341", color: "text-brand-400" },
              { label: "Protein", val: "167g", color: "text-neon-cyan" },
              { label: "Workouts", val: "5", color: "text-neon-green" },
              { label: "Streak", val: "14🔥", color: "text-yellow-400" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-border/40 bg-card/60 p-2.5">
                <div className="text-xs text-muted-foreground mb-1">{s.label}</div>
                <div className={`text-lg font-mono font-bold ${s.color}`}>{s.val}</div>
              </div>
            ))}
          </div>

          {/* Chart placeholder */}
          <div className="flex gap-2 h-24 md:h-36">
            <div className="flex-1 rounded-xl border border-border/40 bg-card/60 p-3">
              <div className="text-xs text-muted-foreground mb-2">Weight Trend</div>
              <div className="flex items-end gap-1 h-16 md:h-24">
                {[60, 75, 55, 85, 70, 90, 80, 95, 78, 88, 85, 92].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm bg-brand-500/40"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="w-32 md:w-48 rounded-xl border border-border/40 bg-card/60 p-3 space-y-2">
              <div className="text-xs text-muted-foreground">Today&apos;s workout</div>
              {["Bench Press", "Squat", "Deadlift"].map((ex) => (
                <div key={ex} className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                  <div className="text-xs truncate">{ex}</div>
                </div>
              ))}
              <div className="mt-auto pt-1">
                <div className="h-6 w-full rounded-md bg-brand-500/30 flex items-center justify-center">
                  <span className="text-xs text-brand-300 font-medium">Start Workout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
