"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Mail } from "lucide-react";
import { toast } from "sonner";
import { forgetPassword } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const schema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type FormData = z.infer<typeof schema>;

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    const result = await forgetPassword({
      email: data.email,
      redirectTo: "/auth/reset-password",
    });

    if (result.error) {
      toast.error(result.error.message ?? "Something went wrong. Please try again.");
      return;
    }

    setSent(true);
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="rounded-2xl border border-border/60 bg-card/80 backdrop-blur-sm p-8 shadow-glass text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500/20 mx-auto mb-6">
            <Mail className="h-8 w-8 text-brand-400" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Check your email</h1>
          <p className="text-muted-foreground text-sm mb-6">
            We sent a password reset link to{" "}
            <span className="text-foreground font-medium">{getValues("email")}</span>.
            It expires in 1 hour.
          </p>
          <Button variant="outline" className="w-full" onClick={() => setSent(false)}>
            Try a different email
          </Button>
          <p className="text-center text-sm text-muted-foreground mt-4">
            <Link href="/auth/login" className="text-brand-400 hover:text-brand-300 transition-colors">
              Back to sign in
            </Link>
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md"
    >
      <div className="rounded-2xl border border-border/60 bg-card/80 backdrop-blur-sm p-8 shadow-glass">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold tracking-tight mb-1">Forgot password?</h1>
          <p className="text-sm text-muted-foreground">
            Enter your email and we&apos;ll send you a reset link.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="forgot-email">Email Address</Label>
            <Input
              id="forgot-email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              className={errors.email ? "border-destructive" : ""}
              {...register("email")}
            />
            {errors.email && (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>

          <Button
            type="submit"
            id="forgot-password-btn"
            disabled={isSubmitting}
            className="w-full h-11 bg-gradient-brand hover:opacity-90 text-white border-0 shadow-brand font-semibold"
          >
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            {isSubmitting ? "Sending…" : "Send Reset Link"}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Remembered it?{" "}
          <Link href="/auth/login" className="text-brand-400 hover:text-brand-300 font-medium transition-colors">
            Back to sign in
          </Link>
        </p>
      </div>
    </motion.div>
  );
}
