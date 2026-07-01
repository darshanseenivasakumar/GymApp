import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);
const FROM = process.env.RESEND_FROM_EMAIL ?? "noreply@fitforge.app";
const APP_NAME = "FitForge";

interface EmailOptions {
  to: string;
  name: string;
  url: string;
}

export async function sendVerificationEmail({ to, name, url }: EmailOptions) {
  await resend.emails.send({
    from: FROM,
    to,
    subject: `Verify your ${APP_NAME} email address`,
    html: buildVerificationEmail(name, url),
  });
}

export async function sendResetPasswordEmail({ to, name, url }: EmailOptions) {
  await resend.emails.send({
    from: FROM,
    to,
    subject: `Reset your ${APP_NAME} password`,
    html: buildResetPasswordEmail(name, url),
  });
}

export async function sendChangeEmailEmail({ to, name, url }: EmailOptions) {
  await resend.emails.send({
    from: FROM,
    to,
    subject: `Confirm your new ${APP_NAME} email address`,
    html: buildChangeEmailEmail(name, url),
  });
}

export async function sendWelcomeEmail({ to, name }: { to: string; name: string }) {
  await resend.emails.send({
    from: FROM,
    to,
    subject: `Welcome to ${APP_NAME}! Let's get started 🏋️`,
    html: buildWelcomeEmail(name),
  });
}

// ─── Email Templates ──────────────────────────────────────────────────────────

const emailBase = (content: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>FitForge</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #0f1117; color: #e2e8f0; }
    .container { max-width: 560px; margin: 40px auto; padding: 0 16px; }
    .card { background: #161b27; border: 1px solid #2d3748; border-radius: 16px; overflow: hidden; }
    .header { background: linear-gradient(135deg, #7c3aed, #06b6d4); padding: 32px; text-align: center; }
    .logo { font-size: 24px; font-weight: 800; color: white; letter-spacing: -0.5px; }
    .body { padding: 32px; }
    .title { font-size: 22px; font-weight: 700; margin-bottom: 12px; color: #f1f5f9; }
    .text { font-size: 15px; line-height: 1.6; color: #94a3b8; margin-bottom: 16px; }
    .button { display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #7c3aed, #06b6d4); color: white; text-decoration: none; border-radius: 10px; font-weight: 600; font-size: 15px; margin: 8px 0 20px; }
    .note { font-size: 13px; color: #64748b; margin-top: 20px; padding-top: 20px; border-top: 1px solid #2d3748; }
    .footer { padding: 20px 32px; text-align: center; font-size: 12px; color: #4a5568; border-top: 1px solid #2d3748; }
  </style>
</head>
<body>
  <div class="container">
    <div class="card">
      <div class="header">
        <div class="logo">⚡ FitForge</div>
      </div>
      <div class="body">${content}</div>
      <div class="footer">© ${new Date().getFullYear()} FitForge Inc. · <a href="https://fitforge.app" style="color:#7c3aed;">fitforge.app</a></div>
    </div>
  </div>
</body>
</html>
`;

function buildVerificationEmail(name: string, url: string) {
  return emailBase(`
    <div class="title">Verify your email address</div>
    <p class="text">Hey ${name}! Thanks for signing up to FitForge. Click the button below to verify your email and start your fitness journey.</p>
    <div style="text-align:center;">
      <a href="${url}" class="button">Verify Email Address</a>
    </div>
    <p class="note">This link expires in 24 hours. If you didn't create a FitForge account, you can safely ignore this email.</p>
  `);
}

function buildResetPasswordEmail(name: string, url: string) {
  return emailBase(`
    <div class="title">Reset your password</div>
    <p class="text">Hey ${name}, we received a request to reset your FitForge password. Click the button below to choose a new password.</p>
    <div style="text-align:center;">
      <a href="${url}" class="button">Reset Password</a>
    </div>
    <p class="note">This link expires in 1 hour. If you didn't request a password reset, you can safely ignore this email.</p>
  `);
}

function buildChangeEmailEmail(name: string, url: string) {
  return emailBase(`
    <div class="title">Confirm your new email</div>
    <p class="text">Hey ${name}, you requested to change your FitForge email address. Click the button below to confirm your new email.</p>
    <div style="text-align:center;">
      <a href="${url}" class="button">Confirm Email Change</a>
    </div>
    <p class="note">This link expires in 24 hours. If you didn't request this change, please contact support immediately.</p>
  `);
}

function buildWelcomeEmail(name: string) {
  return emailBase(`
    <div class="title">Welcome to FitForge! 🏋️</div>
    <p class="text">Hey ${name}, you're officially part of the FitForge community! Here's what you can do next:</p>
    <ul style="color:#94a3b8;font-size:14px;line-height:2;padding-left:20px;margin-bottom:20px;">
      <li>Complete your profile and set your fitness goals</li>
      <li>Log your first workout from our 3000+ exercise library</li>
      <li>Track your nutrition with barcode scanning</li>
      <li>Generate a personalized AI workout plan</li>
      <li>Connect with friends and join challenges</li>
    </ul>
    <div style="text-align:center;">
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" class="button">Go to Dashboard</a>
    </div>
  `);
}
