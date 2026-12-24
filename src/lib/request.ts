import * as z from "zod/mini";
import { SERVICES, URGENCIES, type ServiceKey, type Urgency } from "@/content/services";

const keys = <T extends string>(o: Record<T, unknown>) => Object.keys(o) as [T, ...T[]];
const text = (max: number, missing: string) => z.string(missing).check(z.trim(), z.minLength(1, missing), z.maxLength(max, `Use ${max} characters or fewer.`));

/** "(614) 555-0142", "1-614-555-0142" and "+1 614 555 0142" all become +16145550142. */
export function usPhone(value: string): string | undefined {
  const digits = value.replace(/[\s().+-]/g, "").replace(/^1(?=\d{10}$)/, "");
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(digits) ? `+1${digits}` : undefined;
}

/** One set of rules for each screen of the form. The browser uses them to move on, the server to save. */
export const SCREENS = [
  z.object({ service: z.enum(keys(SERVICES), "Choose what you need."), urgency: z.enum(keys(URGENCIES), "Choose how soon you need us.") }),
  z.object({ street: text(120, "Enter the street and house number."), city: text(60, "Enter the city or town."), zip: z.string("Enter a 5-digit ZIP code.").check(z.trim(), z.regex(/^\d{5}$/, "Enter a 5-digit ZIP code.")) }),
  z.object({
    name: text(100, "Enter your name."),
    phone: z.string("Enter a 10-digit US phone number.").check(z.refine((v) => !!usPhone(v), "Enter a 10-digit US phone number.")),
    email: z.string().check(z.trim(), z.maxLength(200, "Use 200 characters or fewer."), z.refine((v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Enter an email address like name@example.com.")),
    note: z.string().check(z.trim(), z.maxLength(1000, "Use 1,000 characters or fewer.")),
    consent: z.literal("yes", "Tick this box so that we may contact you."),
  }),
] as const;

export const FIELDS = [["service", "urgency"], ["street", "city", "zip"], ["name", "phone", "email", "note", "consent"]] as const;
export type Field = (typeof FIELDS)[number][number];
export type Values = Record<Field, string>;
export type Errors = Partial<Record<Field, string>>;
export const EMPTY: Values = { service: "", urgency: "", street: "", city: "", zip: "", name: "", phone: "", email: "", note: "", consent: "" };

export function check(screen: number, values: Values): Errors {
  const result = SCREENS[screen].safeParse(values);
  const errors: Errors = {};
  for (const { path, message } of result.error?.issues ?? []) errors[path[0] as Field] ??= message;
  return errors;
}

/** The first screen with a wrong answer, or -1 if everything is right. */
export function firstWrong(values: Values): { screen: number; errors: Errors } {
  for (let screen = 0; screen < SCREENS.length; screen++) {
    const errors = check(screen, values);
    if (Object.keys(errors).length) return { screen, errors };
  }
  return { screen: -1, errors: {} };
}

/** What the lead system receives. It is the same format that Docket and the owner dashboard accept. */
export function toEnquiry(values: Values, form: string, submission: string) {
  const v = Object.fromEntries(Object.entries(values).map(([k, t]) => [k, t.trim()])) as Values;
  return {
    form, submission,
    name: v.name, phone: usPhone(v.phone)!, email: v.email || undefined, address: `${v.street}, ${v.city}, OH ${v.zip}`.slice(0, 200),
    service: SERVICES[v.service as ServiceKey], urgency: v.urgency as Urgency, note: v.note || undefined, emailConsent: !!v.email,
  };
}
