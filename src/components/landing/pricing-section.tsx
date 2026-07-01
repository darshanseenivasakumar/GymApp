"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const plans = [
  {
    id: "free",
    name: "Free",
    description: "Perfect for getting started",
    priceMonthly: 0,
    priceYearly: 0,
    badge: null,
    features: [
      "Unlimited workout logging",
      "Basic exercise library (500+ exercises)",
      "Body measurement tracking",
      "Basic progress charts",
      "Social feed (view only)",
      "5 workout templates",
      "Basic nutrition tracking",
    ],
    cta: "Start Free",
    ctaHref: "/auth/signup",
    highlighted: false,
  },
  {
    id: "premium",
    name: "Premium",
    description: "For serious athletes",
    priceMonthly: 14.99,
    priceYearly: 9.99,
    badge: "Most Popular",
    features: [
      "Everything in Free",
      "AI workout & diet generator",
      "Full exercise library (3000+ exercises)",
      "Advanced analytics & insights",
      "Unlimited workout templates",
      "Social features (post, like, comment)",
      "Barcode scanner for nutrition",
      "Progress photo timeline",
      "Gamification (XP, badges, challenges)",
      "Priority support",
      "Export data (CSV/PDF)",
    ],
    cta: "Start Free Trial",
    ctaHref: "/auth/signup?plan=premium",
    highlighted: true,
  },
  {
    id: "trainer",
    name: "Trainer Pro",
    description: "For fitness professionals",
    priceMonthly: 49.99,
    priceYearly: 39.99,
    badge: null,
    features: [
      "Everything in Premium",
      "Up to 50 active clients",
      "Client progress dashboard",
      "Assign custom workout plans",
      "Assign custom nutrition plans",
      "Appointment scheduling",
      "Client messaging",
      "Revenue analytics",
      "White-label client portal",
      "API access",
    ],
    cta: "Get Trainer Pro",
    ctaHref: "/auth/signup?plan=trainer",
    highlighted: false,
  },
  {
    id: "gym",
    name: "Gym",
    description: "For gym owners & facilities",
    priceMonthly: 199,
    priceYearly: 149,
    badge: "Enterprise",
    features: [
      "Everything in Trainer Pro",
      "Unlimited members",
      "Unlimited staff & trainers",
      "Member management system",
      "Attendance tracking",
      "Membership plans & billing",
      "Gym analytics dashboard",
      "Equipment management",
      "Custom gym branding",
      "Priority onboarding",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
    ctaHref: "/contact?plan=gym",
    highlighted: false,
  },
];

export function PricingSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[400px] w-[800px] rounded-full bg-brand-900/20 blur-[150px]" />
      </div>

      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-sm font-semibold text-brand-400 tracking-wider uppercase mb-3 block">
            Simple Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Choose your plan
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Start free. Upgrade when you&apos;re ready. No hidden fees.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-3">
            <span className={cn("text-sm font-medium", !yearly && "text-foreground", yearly && "text-muted-foreground")}>
              Monthly
            </span>
            <button
              onClick={() => setYearly(!yearly)}
              className={cn(
                "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                yearly ? "bg-brand-500" : "bg-muted"
              )}
              role="switch"
              aria-checked={yearly}
            >
              <span
                className={cn(
                  "inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm",
                  yearly ? "translate-x-6" : "translate-x-1"
                )}
              />
            </button>
            <span className={cn("text-sm font-medium", yearly && "text-foreground", !yearly && "text-muted-foreground")}>
              Yearly
              <Badge className="ml-2 text-xs bg-neon-green/20 text-neon-green border-neon-green/30">
                Save 33%
              </Badge>
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={cn(
                "relative rounded-2xl border p-6 flex flex-col gap-5 transition-all duration-300",
                plan.highlighted
                  ? "border-brand-500/60 bg-gradient-to-b from-brand-950/50 to-card shadow-brand-lg scale-[1.02]"
                  : "border-border/60 bg-card/60 hover:border-border hover:shadow-glass-sm"
              )}
            >
              {plan.badge && (
                <Badge
                  className={cn(
                    "absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1",
                    plan.highlighted
                      ? "bg-gradient-brand text-white border-0"
                      : plan.badge === "Enterprise"
                      ? "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
                      : "bg-muted text-foreground"
                  )}
                >
                  {plan.badge}
                </Badge>
              )}

              <div>
                <h3 className="font-bold text-lg mb-1">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold font-mono">
                    ${yearly ? plan.priceYearly : plan.priceMonthly}
                  </span>
                  {plan.priceMonthly > 0 && (
                    <span className="text-muted-foreground text-sm">/mo</span>
                  )}
                </div>
                {yearly && plan.priceMonthly > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Billed ${(plan.priceYearly * 12).toFixed(0)}/year
                  </p>
                )}
              </div>

              <Button
                asChild
                className={cn(
                  "w-full font-semibold",
                  plan.highlighted
                    ? "bg-gradient-brand hover:opacity-90 text-white border-0 shadow-brand"
                    : "border-border/60"
                )}
                variant={plan.highlighted ? "default" : "outline"}
              >
                <Link href={plan.ctaHref}>
                  {plan.highlighted && <Zap className="mr-2 h-4 w-4" />}
                  {plan.cta}
                </Link>
              </Button>

              <ul className="space-y-2.5 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 shrink-0 mt-0.5 text-brand-400" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
