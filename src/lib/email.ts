import { Resend } from "resend";
import { profile } from "@/lib/data/profile";

type ContactEmailPayload = {
  name: string;
  email: string;
  message: string;
};

export function isResendConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

export async function sendContactNotification(payload: ContactEmailPayload) {
  if (!isResendConfigured()) return { sent: false as const };

  const resend = new Resend(process.env.RESEND_API_KEY);
  const to = process.env.NOTIFY_EMAIL ?? profile.email;
  const from =
    process.env.RESEND_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: payload.email,
    subject: `New portfolio message from ${payload.name}`,
    html: `
      <h2>New contact form submission</h2>
      <p><strong>Name:</strong> ${payload.name}</p>
      <p><strong>Email:</strong> ${payload.email}</p>
      <p><strong>Message:</strong></p>
      <p>${payload.message.replace(/\n/g, "<br>")}</p>
    `,
  });

  if (error) {
    console.error("Resend error:", error);
    return { sent: false as const, error: error.message };
  }

  return { sent: true as const };
}
