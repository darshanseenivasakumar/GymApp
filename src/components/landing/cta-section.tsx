"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-950/30 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] rounded-full bg-brand-600/15 blur-[150px]" />
      </div>

      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl border border-brand-500/30 bg-gradient-to-br from-brand-950/50 via-card/80 to-card/50 p-12 md:p-16 text-center overflow-hidden"
        >
          {/* Corner glows */}
          <div className="absolute top-0 left-0 h-32 w-32 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-32 w-32 rounded-full bg-cyan-500/20 blur-3xl" />

          <div className="relative">
            <div className="flex justify-center mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-brand shadow-brand-lg">
                <Zap className="h-8 w-8 text-white" />
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 max-w-3xl mx-auto">
              Ready to forge your{" "}
              <span className="text-gradient-brand">best body?</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Join 2.4 million athletes already training smarter. Start completely free — no
              credit card required.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                size="lg"
                asChild
                className="bg-gradient-brand hover:opacity-90 text-white shadow-brand-lg border-0 h-12 px-10 text-base font-semibold"
              >
                <Link href="/auth/signup">
                  Start Free Today
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="h-12 px-10 text-base font-semibold border-border/60 hover:bg-accent/10"
              >
                <Link href="/auth/login">Sign In</Link>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mt-6">
              Free forever · Premium from $9.99/mo · Cancel anytime
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
