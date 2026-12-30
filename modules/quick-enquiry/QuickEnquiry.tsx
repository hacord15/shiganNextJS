"use client";

import { useEffect, useId, useRef, useState, useActionState } from "react";
import AppLink from "@/components/ui/AppLink";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { site } from "@/config/site";
import { submitContact } from "@/app/(site)/contact/actions";
import { initialContactState, type ContactField } from "@/lib/contact";

const input =
  "transition-quick h-[46px] w-full rounded-[10px] border-[1.5px] border-[#dde1ea] bg-white pl-10 pr-3 text-[14px] text-ink outline-none placeholder:text-[#9aa3b5] focus:border-brand focus:shadow-[0_0_0_3px_rgba(225,6,28,.12)] aria-[invalid=true]:border-brand";
const textarea =
  "transition-quick min-h-[86px] w-full resize-none rounded-[10px] border-[1.5px] border-[#dde1ea] bg-white pl-10 pr-3 pt-3 text-[14px] text-ink outline-none placeholder:text-[#9aa3b5] focus:border-brand focus:shadow-[0_0_0_3px_rgba(225,6,28,.12)] aria-[invalid=true]:border-brand";

export default function QuickEnquiry() {
  const [open, setOpen] = useState(false);
  const [state, formAction, pending] = useActionState(submitContact, initialContactState);
  const titleId = useId();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const { values, errors } = state;

  useEffect(() => {
    if (state.status === "success") {
      const t = setTimeout(() => setOpen(false), 2500);
      return () => clearTimeout(t);
    }
  }, [state.status]);

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const a = (f: ContactField) => ({
    id: f,
    name: f,
    "aria-invalid": errors[f] ? (true as const) : undefined,
    "aria-describedby": errors[f] ? `${f}-error` : undefined,
  });

  return (
    <>
      {/* Floating Quick Enquiry card */}
      <div
        className={`fixed top-1/2 right-4 z-[90] w-[340px] max-w-[calc(100vw-32px)] -translate-y-1/2 transition-all duration-300 ${
          open
            ? "pointer-events-auto translate-x-0 opacity-100"
            : "pointer-events-none translate-x-6 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_30px_80px_rgba(15,23,42,.25)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-[#e1061c] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <Icon name="mail" className="text-[22px]" />
              <div>
                <b id={titleId} className="block text-[15px] leading-[1.15] font-extrabold">
                  Quick enquiry 
                </b>
                <span className="text-[11px] text-white/85">Get in touch with our team</span>
              </div>
            </div>
            <button
              ref={closeBtn}
              type="button"
              aria-label="Close quick enquiry"
              onClick={() => setOpen(false)}
              className="grid size-7 place-items-center rounded-full bg-white/15 text-[18px] hover:bg-white/25"
            >
              <Icon name="x" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4">
            {state.status === "success" ? (
              <div className="flex flex-col items-center gap-2 py-6 text-center">
                <span className="grid size-12 place-items-center rounded-full bg-leaf-soft text-[24px] text-leaf">
                  <Icon name="check" />
                </span>
                <b className="text-[15px] text-navy">Thank you!</b>
                <p className="text-[13px] text-muted">{state.message}</p>
              </div>
            ) : (
              <form action={formAction} noValidate className="grid gap-3">
                {/* Name */}
                <div className="relative">
                  <Icon name="people" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[18px] text-navy" />
                  <input
                    {...a("name")}
                    className={input}
                    defaultValue={values.name}
                    autoComplete="name"
                    placeholder="Your Name *"
                  />
                </div>

                {/* Email */}
                <div className="relative">
                  <Icon name="mail" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[18px] text-navy" />
                  <input
                    {...a("email")}
                    className={input}
                    type="email"
                    defaultValue={values.email}
                    autoComplete="email"
                    placeholder="Email Address *"
                  />
                </div>

                {/* Phone */}
                <div className="relative">
                  <Icon name="phone" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[18px] text-navy" />
                  <span className="pointer-events-none absolute top-1/2 left-9 -translate-y-1/2 text-[13px] font-semibold text-navy">
                    +91
                  </span>
                  <input
                    {...a("phone")}
                    className={`${input} pl-[70px]`}
                    type="tel"
                    inputMode="tel"
                    defaultValue={values.phone}
                    autoComplete="tel"
                    placeholder="Mobile Number *"
                  />
                </div>

                {/* Company */}
                <div className="relative">
                  <Icon name="building" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[18px] text-navy" />
                  <input
                    {...a("company")}
                    className={input}
                    defaultValue={values.company}
                    autoComplete="organization"
                    placeholder="Company / Organization"
                  />
                </div>

                {/* Service interested in */}
                <div className="relative">
                  <Icon name="cog" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[18px] text-navy" />
                  <select
                    {...a("interest")}
                    className={`${input} cursor-pointer appearance-none pr-9`}
                    defaultValue={values.interest}
                  >
                    <option value="">Service Interested In</option>
                    <option value="Retrofitting">Retrofitting</option>
                    <option value="Fire Detection & Suppression">Fire Detection & Suppression</option>
                    <option value="Fuel Transformation">Fuel Transformation</option>
                    <option value="Other">Other</option>
                  </select>
                  <Icon
                    name="chev"
                    className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[16px] text-navy"
                  />
                </div>

                {/* Message */}
                <div className="relative">
                  <Icon name="doc" className="pointer-events-none absolute top-3.5 left-3 text-[18px] text-navy" />
                  <textarea
                    {...a("message")}
                    className={textarea}
                    defaultValue={values.message}
                    placeholder="Your Message"
                  />
                </div>

                {/* Hidden default for required field the quick form doesn't ask */}
                <input type="hidden" name="asset" value={values.asset || ""} />

                {/* Consent */}
                <label className="flex items-start gap-2 text-[11px] leading-4 text-muted">
                  <input
                    type="checkbox"
                    name="consent"
                    value="yes"
                    required
                    className="mt-0.5 size-4 shrink-0 accent-[#e1061c]"
                  />
                  <span>
                    I agree to the processing of my information as described in the{" "}
                    <AppLink
                      href={site.privacyHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand hover:underline"
                    >
                      Privacy Policy
                    </AppLink>
                    .
                  </span>
                </label>

                {/* honeypot */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                {state.status === "error" && (
                  <p className="rounded-lg bg-brand-soft px-3 py-2 text-[12.5px] font-semibold text-brand">
                    {state.message}
                  </p>
                )}

                <Button
                  type="submit"
                  size="xl"
                  disabled={pending}
                  className="mt-1 w-full !justify-between !rounded-xl !bg-[#e1061c] !px-5 !text-[15px] !font-extrabold hover:!bg-[#b80416] disabled:opacity-70"
                >
                  {pending ? "Sending…" : "Submit enquiry "}
                  <Icon name="arrow" />
                </Button>
                   
                {/* <p className="text-center text-[11px] text-muted">
                  By submitting, you agree to our{" "}
                  <AppLink
                    href={site.privacyHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand hover:underline"
                  >
                    Privacy Policy
                  </AppLink>
                  .
                </p> */}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Right-edge vertical tab — matches reference image */}
      <button
        type="button"
        aria-label="Open quick enquiry "
        onClick={() => setOpen(true)}
        className={`group fixed top-1/2 right-0 z-[85] flex -translate-y-1/2 flex-col items-center gap-3 rounded-l-[18px] bg-[#e1061c] py-5 pr-2 pl-2.5 text-white shadow-[0_12px_30px_rgba(225,6,28,.35)] ring-1 ring-white/50 transition-all duration-300 hover:bg-[#b80416] ${
          open ? "pointer-events-none translate-x-full opacity-0" : "translate-x-0 opacity-100"
        }`}
      >
        {/* Chat / message icon */}
        <Icon name="mail" className="text-[22px]" />

        {/* Vertical label, reading top → bottom */}
        <span className="text-[14px] leading-none font-extrabold tracking-[.01em] [writing-mode:vertical-rl] [text-orientation:mixed]">
          Quick enquiry 
        </span>

        {/* Down arrow */}
        <Icon name="arrow" className="rotate-90 text-[18px]" />
      </button>
    </>
  );
}