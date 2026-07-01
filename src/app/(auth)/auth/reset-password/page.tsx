"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { resetPassword } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const schema = z.object({
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain an uppercase letter")
    .regex(/[0-9]/, "Must contain a number"),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type FormData = z.infer<typeof schema>;

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    if (!token) {
      toast.error("Invalid or expired reset link. Please request a new one.");
      return;
    }

    const result = await resetPassword({ newPassword: data.password, token });

    if (result.error) {
      toast.error(result.error.message ?? "Invalid or expired link. Please request a new one.");
      return;
    }

    setSuccess(true);
    setTimeout(() => router.push("/auth/login"), 3000);
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="rounded-2xl border border-border/60 bg-card/80 backdrop-blur-sm p-8 shadow-glass text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-neon-green/20 mx-auto mb-6">
            <CheckCircle2 className="h-8 w-8 text-neon-green" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Password reset!</h1>
          <p className="text-muted-foreground text-sm">
            Your password has been changed. Redirecting you to sign in…
          </p>
        </div>
      </motion.div>
    );
  }

  if (!token) {
    return (
      <div className="w-full max-w-md rounded-2xl border border-destructive/60 bg-card/80 p-8 text-center">
        <p className="text-destructive">Invalid or expired reset link.</p>
        <Link href="/auth/forgot-password" className="text-brand-400 text-sm mt-2 block">
          Request a new link
        </Link>
      </div>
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
          <h1 className="text-2xl font-bold tracking-tight mb-1">Set new password</h1>
          <p className="text-sm text-muted-foreground">Choose a strong password for your account</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="new-password">New Password</Label>
            <div className="relative">
              <Input
                id="new-password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
                autoComplete="new-password"
                className={errors.password ? "border-destructive pr-10" : "pr-10"}
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-destructive">{errors.password.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="confirm-password">Confirm Password</Label>
            <Input
              id="confirm-password"
              type="password"
              placeholder="Repeat your password"
              autoComplete="new-password"
              className={errors.confirmPassword ? "border-destructive" : ""}
              {...register("confirmPassword")}
            />
            {errors.confirmPassword && (
              <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>
            )}
          </div>

          <Button
            type="submit"
            id="reset-password-btn"
            disabled={isSubmitting}
            className="w-full h-11 bg-gradient-brand hover:opacity-90 text-white border-0 shadow-brand font-semibold"
          >
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
            {isSubmitting ? "Resetting…" : "Reset Password"}
          </Button>
        </form>
      </div>
    </motion.div>
  );
}
