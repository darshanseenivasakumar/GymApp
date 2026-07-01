import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { twoFactor } from "better-auth/plugins";
import { db } from "@/lib/prisma";

export const auth = betterAuth({
  database: prismaAdapter(db, {
    provider: "postgresql",
  }),

  // ── Email & Password ──────────────────────────
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    sendResetPassword: async ({ user, url }) => {
      const { sendResetPasswordEmail } = await import("@/lib/email");
      await sendResetPasswordEmail({ to: user.email, name: user.name ?? "there", url });
    },
  },

  // ── Email Verification ────────────────────────
  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      const { sendVerificationEmail } = await import("@/lib/email");
      await sendVerificationEmail({ to: user.email, name: user.name ?? "there", url });
    },
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
  },

  // ── Social Providers ──────────────────────────
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
    apple: {
      clientId: process.env.APPLE_CLIENT_ID!,
      clientSecret: process.env.APPLE_CLIENT_SECRET!,
    },
  },

  // ── Session ───────────────────────────────────
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24,     // Update if older than 1 day
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5, // Cache session for 5 min
    },
  },

  // ── Plugins ───────────────────────────────────
  plugins: [
    twoFactor({
      issuer: "FitForge",
      totpOptions: {
        digits: 6,
        period: 30,
      },
    }),
  ],

  // ── User ──────────────────────────────────────
  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: "MEMBER",
        required: false,
        input: false, // only server can set
      },
      username: {
        type: "string",
        required: false,
        unique: true,
      },
    },
    changeEmail: {
      enabled: true,
      sendChangeEmailVerification: async ({ user, newEmail, url }) => {
        const { sendChangeEmailEmail } = await import("@/lib/email");
        await sendChangeEmailEmail({ to: newEmail, name: user.name ?? "there", url });
      },
    },
  },

  // ── Account ───────────────────────────────────
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google", "apple"],
    },
  },

  // ── Rate Limiting ─────────────────────────────
  rateLimit: {
    window: 60,   // 1 minute
    max: 10,      // 10 auth requests per minute
  },

  // ── Trusted Origins ───────────────────────────
  trustedOrigins: [
    process.env.NEXT_PUBLIC_APP_URL!,
    "http://localhost:3000",
  ],

  // ── Callbacks ─────────────────────────────────
  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          // Create profile, gamification profile on user creation
          await db.profile.create({
            data: { userId: user.id },
          });
          await db.gamificationProfile.create({
            data: { userId: user.id },
          });
          // Generate username if not set
          if (!user.username) {
            const base = (user.email.split("@")[0] ?? "user").replace(/[^a-z0-9]/gi, "").toLowerCase();
            const random = Math.floor(Math.random() * 9999).toString().padStart(4, "0");
            await db.user.update({
              where: { id: user.id },
              data: { username: `${base}${random}` },
            });
          }
        },
      },
    },
  },
});

export type Session = typeof auth.$Infer.Session;
