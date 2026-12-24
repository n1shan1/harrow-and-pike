"use server";

import { createHash, randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { EMPTY, FIELDS, firstWrong, toEnquiry, type Errors, type Field, type Values } from "./request";

export type Result =
  | { state: "open" }
  | { state: "wrong"; screen: number; errors: Errors; values: Values }
  | { state: "failed"; message: string; values: Values }
  | { state: "done"; saved: boolean; name: string; dashboard?: string };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const text = (form: FormData, name: string) => String(form.get(name) ?? "").slice(0, 2000);
const CALL = "Call (614) 555-0142 instead.";

/** Checks the whole form again and saves it as a lead. Without a lead system it says so, and saves nothing. */
export async function sendRequest(_: Result, form: FormData): Promise<Result> {
  const values: Values = { ...EMPTY };
  for (const name of FIELDS.flat()) values[name] = text(form, name);
  // People never see this box. Programs fill it in, and get an answer that teaches them nothing.
  if (text(form, "company")) return { state: "done", saved: false, name: values.name };

  const { screen, errors } = firstWrong(values);
  if (screen >= 0) return { state: "wrong", screen, errors, values };

  const office = text(form, "office"), sent = text(form, "submission");
  const own = UUID.test(office); // Opened from a visitor’s own dashboard.
  const formId = own ? office : process.env.LEADS_FORM_ID;
  const name = values.name.trim();
  if (!process.env.LEADS_URL || !formId) return { state: "done", saved: false, name };

  // The same form sent twice carries the same number, so it becomes one lead.
  const submission = UUID.test(sent) ? sent : randomUUID();
  try {
    const answer = await fetch(process.env.LEADS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(process.env.LEADS_KEY && { Authorization: `Bearer ${process.env.LEADS_KEY}`, "X-Visitor": await visitor() }) },
      body: JSON.stringify(toEnquiry(values, formId, submission)),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (answer.ok) {
      const dashboard = process.env.DASHBOARD_URL?.replace(/\/$/, "");
      return { state: "done", saved: true, name, dashboard: dashboard && (own ? `${dashboard}/today` : `${dashboard}/?request=${submission}`) };
    }
    const body = (await answer.json().catch(() => ({}))) as { error?: string; fields?: Record<string, string> };
    console.error("The lead system refused a request", answer.status, body.error);
    const theirs = body.fields?.phone ? "phone" : body.fields?.email ? "email" : undefined;
    if (theirs) return { state: "wrong", screen: 2, errors: { [theirs as Field]: body.fields![theirs] }, values };
    if (answer.status === 429) return { state: "failed", message: `You’ve sent several requests in a short time, so this one wasn’t saved. ${CALL}`, values };
  } catch (error) {
    console.error("The lead system didn’t answer", error);
  }
  return { state: "failed", message: `Your request wasn’t saved. Your answers are still here, so you can try again. ${CALL}`, values };
}

/** Lets the lead system limit one visitor without ever learning their address. */
async function visitor() {
  const address = (await headers()).get(process.env.CLIENT_IP_HEADER || "x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
  return createHash("sha256").update(`${process.env.LEADS_KEY}${address}`).digest("hex");
}
