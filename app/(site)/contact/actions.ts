"use server";

import { site } from "@/config/site";
import { emptyValues, validateContact, type ContactState } from "@/lib/contact";

const THANKS = "Thank you! Your message has been sent — we'll get back to you shortly.";

/**
 * Sends the enquiry by email using Resend's HTTP API (no extra npm package).
 * Env (set in .env.local / your host):
 *   RESEND_API_KEY      – required in production
 *   CONTACT_TO_EMAIL    – where enquiries go (default: site.email)
 *   CONTACT_FROM_EMAIL  – verified sender, e.g. "Shigan Website <contact@shigantechsolutions.com>"
 * In development with no key set, the message is just printed to the terminal.
 */
async function sendEmail(subject: string, text: string, replyTo: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`\n[contact form — RESEND_API_KEY not set, not emailed]\n${subject}\n\n${text}\n`);
      return true;
    }
    console.error("Contact form: RESEND_API_KEY is not set.");
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "Shigan Website <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL ?? site.email],
        reply_to: replyTo,
        subject,
        text,
      }),
    });
    if (!res.ok) console.error("Contact form: Resend error", res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error("Contact form: send failed", err);
    return false;
  }
}

export async function submitContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // honeypot: real users never fill this hidden field, bots do
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { status: "success", message: THANKS, errors: {}, values: emptyValues };
  }

  // includes the consent check: no tick, no send
  const { values, errors } = validateContact(Object.fromEntries(formData.entries()));
  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please fix the highlighted fields.", errors, values };
  }

  const text = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Company: ${values.company || "—"}`,
    `Interested in: ${values.interest}`,
    `Asset: ${values.asset || "—"}`,
    "",
    "Message:",
    values.message,
    "",
    `Consent: accepted Privacy Policy & Cookie Policy on ${new Date().toISOString()}`,
  ].join("\n");

  const ok = await sendEmail(`New website enquiry: ${values.interest} — ${values.name}`, text, values.email);
  if (!ok) {
    return {
      status: "error",
      message: `Sorry, we couldn't send your message. Please call ${site.phone} or email ${site.email}.`,
      errors: {},
      values,
    };
  }
  return { status: "success", message: THANKS, errors: {}, values: emptyValues };
}
