/** Shared contact-form types, options and validation (used by the form and the server action). */

export const FIELDS = ["name", "email", "phone", "company", "interest", "asset", "message", "consent"] as const;
export type ContactField = (typeof FIELDS)[number];
export type ContactValues = Record<ContactField, string>;

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors: Partial<Record<ContactField, string>>;
  values: ContactValues;
};

export const emptyValues: ContactValues = { name: "", email: "", phone: "", company: "", interest: "", asset: "", message: "", consent: "" };
export const initialContactState: ContactState = { status: "idle", message: "", errors: {}, values: emptyValues };

export const INTEREST_OPTIONS = [
  "CNG / LNG retrofitting",
  "Dual-fuel conversion",
  "Fire detection & suppression",
  "Savings calculator / pricing",
  "Something else",
] as const;

export const ASSET_OPTIONS = ["Trucks", "Buses", "Vessels", "Generators", "BESS", "Data centre", "Other"] as const;

const MAX: Record<ContactField, number> = { name: 100, email: 120, phone: 20, company: 120, interest: 60, asset: 40, message: 3000, consent: 3 };

/** Trims/limits every field and returns per-field error messages (empty `errors` = valid). */
export function validateContact(input: Record<string, unknown>) {
  const values = {} as ContactValues;
  for (const f of FIELDS) values[f] = String(input[f] ?? "").trim().slice(0, MAX[f]);

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please enter a valid email address.";
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) errors.phone = "Please enter a valid phone number.";
  if (!(INTEREST_OPTIONS as readonly string[]).includes(values.interest)) errors.interest = "Please choose what you're interested in.";
  if (values.message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  // consent checkbox sends "yes" only when ticked — enforced here on the server too
  if (values.consent !== "yes") errors.consent = "Please accept the Privacy Policy and Cookie Policy to continue.";
  return { values, errors };
}
