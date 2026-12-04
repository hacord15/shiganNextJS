"use client";

import { useActionState } from "react";
import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { site } from "@/config/site";
import { ASSET_OPTIONS, INTEREST_OPTIONS, initialContactState, type ContactField } from "@/lib/contact";
import { submitContact } from "./actions";

const control =
  "transition-quick w-full rounded-[10px] border-[1.5px] border-[#dde1ea] bg-white px-3.5 text-[15px] text-ink outline-none placeholder:text-[#9aa3b5] focus:border-brand focus:shadow-[0_0_0_3px_rgba(225,6,28,.12)] aria-[invalid=true]:border-brand";
const input = `${control} h-[50px]`;
const label = "mb-[7px] block text-[13px] font-bold text-navy";
const legalLink = "font-bold text-brand underline-offset-2 hover:underline";

function Field({ name, text, required, error, children }: { name: ContactField; text: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className={label}>
        {text} {required && <span className="text-brand">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-[12.5px] font-semibold text-brand">
          {error}
        </p>
      )}
    </div>
  );
}

/** Contact form (client island). Submits to the `submitContact` server action. */
export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialContactState);
  const { values, errors } = state;
  const a = (f: ContactField) => ({ id: f, name: f, "aria-invalid": errors[f] ? (true as const) : undefined, "aria-describedby": errors[f] ? `${f}-error` : undefined });

  return (
    <form action={formAction} noValidate>
      {state.status !== "idle" && (
        <div
          role={state.status === "error" ? "alert" : "status"}
          className={`mb-5 flex items-start gap-2.5 rounded-xl px-4 py-3 text-[13.5px] font-semibold ${
            state.status === "success" ? "bg-leaf-soft text-leaf" : "bg-brand-soft text-brand"
          }`}
        >
          {state.status === "success" && <Icon name="check" className="mt-0.5 text-[18px]" />}
          {state.message}
        </div>
      )}

      <div className="grid grid-cols-2 gap-x-[18px] gap-y-4 max-[620px]:grid-cols-1">
        <Field name="name" text="Full name" required error={errors.name}>
          <input {...a("name")} className={input} defaultValue={values.name} autoComplete="name" placeholder="Your name" />
        </Field>
        <Field name="company" text="Company" error={errors.company}>
          <input {...a("company")} className={input} defaultValue={values.company} autoComplete="organization" placeholder="Company / fleet name" />
        </Field>
        <Field name="email" text="Email" required error={errors.email}>
          <input {...a("email")} className={input} type="email" defaultValue={values.email} autoComplete="email" placeholder="you@company.com" />
        </Field>
        <Field name="phone" text="Phone" required error={errors.phone}>
          <input {...a("phone")} className={input} type="tel" inputMode="tel" defaultValue={values.phone} autoComplete="tel" placeholder="+91 98765 43210" />
        </Field>
        <Field name="interest" text="I'm interested in" required error={errors.interest}>
          <select {...a("interest")} className={`${input} cursor-pointer`} defaultValue={values.interest}>
            <option value="">Select…</option>
            {INTEREST_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field name="asset" text="Asset type" error={errors.asset}>
          <select {...a("asset")} className={`${input} cursor-pointer`} defaultValue={values.asset}>
            <option value="">Select (optional)…</option>
            {ASSET_OPTIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <div className="col-span-2 max-[620px]:col-span-1">
          <Field name="message" text="Message" required error={errors.message}>
            <textarea {...a("message")} className={`${control} min-h-[140px] resize-y py-3`} defaultValue={values.message} placeholder="Tell us about your fleet or facility — vehicle models, routes, what you'd like to achieve…" />
          </Field>
        </div>
      </div>

      {/* honeypot — hidden from people, bots fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* privacy + cookie policy consent (required) */}
      <div className="mt-5">
        <label
          htmlFor="consent"
          className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-[13px] leading-[1.55] text-ink ${errors.consent ? "border-brand bg-brand-soft" : "border-line bg-[#f9fafc]"}`}
        >
          <input
            {...a("consent")}
            type="checkbox"
            value="yes"
            defaultChecked={values.consent === "yes"}
            className="mt-0.5 size-[18px] flex-none cursor-pointer accent-brand"
          />
          <span>
            I agree to the{" "}
            <AppLink href={site.privacyHref} target="_blank" rel="noopener noreferrer" className={legalLink}>
              Privacy Policy
            </AppLink>{" "}
            and{" "}
            <AppLink href={site.cookieHref} target="_blank" rel="noopener noreferrer" className={legalLink}>
              Cookie Policy
            </AppLink>
            , and consent to {site.name} contacting me about my enquiry. <span className="text-brand">*</span>
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-1.5 text-[12.5px] font-semibold text-brand">
            {errors.consent}
          </p>
        )}
      </div>

      <div className="mt-6">
        <Button type="submit" size="xl" disabled={pending} className="min-w-[200px] disabled:cursor-not-allowed disabled:opacity-70">
          {pending ? "Sending…" : (<>Send message <Icon name="arrow" /></>)}
        </Button>
      </div>
    </form>
  );
}
