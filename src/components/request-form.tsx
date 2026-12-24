"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { startTransition, useActionState, useEffect, useRef, useState, type ReactNode } from "react";
import { isZip, townFor } from "@/content/area";
import { CHOICES, URGENCIES } from "@/content/services";
import { check, EMPTY, type Errors, type Field, type Values } from "@/lib/request";
import { sendRequest, type Result } from "@/lib/send-request";
import { Options } from "./first-screen";

const KEEP = "inspection-request";
const TITLES = ["Tell us about the roof", "Where is the roof?", "How do we reach you?"];

/** Three short screens. Answers stay when you move back, reload, or lose the connection. */
export function RequestForm({ start, first, office }: { start: number; first: Partial<Values>; office?: string }) {
  const [result, send, sending] = useActionState<Result, FormData>(sendRequest, { state: "open" });
  // Without JavaScript the server sends the page again, with the answers and what is wrong with them.
  const [values, setValues] = useState<Values>("values" in result ? result.values : { ...EMPTY, ...first });
  const [errors, setErrors] = useState<Errors>("errors" in result ? result.errors : {});
  const [submission, setSubmission] = useState("");
  const box = useRef<HTMLDivElement>(null);
  // The screen is part of the address, so the browser's back button goes back one screen.
  const asked = Number(useSearchParams().get("screen")) - 1;
  const screen = asked >= 0 && asked < 3 ? asked : start;
  const [moved, setMoved] = useState(0);

  useEffect(() => {
    // Only this tab keeps the answers. They are read after the first paint, because the server can't know them.
    let kept: { values?: Partial<Values>; submission?: string } = {};
    try { kept = JSON.parse(sessionStorage.getItem(KEEP) ?? "{}"); } catch {}
    const known = Object.fromEntries(Object.entries({ ...kept.values, ...first }).filter(([, v]) => v));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- See above.
    setValues((v) => ({ ...v, ...known }));
    setSubmission(kept.submission ?? crypto.randomUUID());
    // eslint-disable-next-line react-hooks/exhaustive-deps -- Once, when the page opens.
  }, []);
  useEffect(() => {
    if (submission) try { sessionStorage.setItem(KEEP, JSON.stringify({ values, submission })); } catch {}
  }, [values, submission]);

  const go = (to: number) => {
    const url = new URL(location.href);
    url.searchParams.set("screen", String(to + 1));
    history.pushState(null, "", url);
    setMoved((n) => n + 1);
  };
  const [seen, setSeen] = useState(result);
  if (seen !== result) {
    setSeen(result);
    if (result.state === "wrong") setErrors(result.errors);
  }
  useEffect(() => {
    if (result.state === "done") try { sessionStorage.removeItem(KEEP); } catch {}
    if (result.state === "done" || result.state === "failed") box.current?.querySelector<HTMLElement>("[data-news]")?.focus();
    if (result.state === "wrong") {
      const url = new URL(location.href);
      url.searchParams.set("screen", String(result.screen + 1));
      history.replaceState(null, "", url);
      setTimeout(() => box.current?.querySelector<HTMLElement>("[aria-invalid=true], [data-wrong] input")?.focus());
    }
  }, [result]);
  useEffect(() => {
    if (moved) box.current?.querySelector<HTMLElement>("[data-current] h2")?.focus();
  }, [moved, screen]);

  const set = (name: Field, value: string) => { setValues((v) => ({ ...v, [name]: value })); setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e)); };
  const next = () => {
    const wrong = check(screen, values);
    setErrors(wrong);
    if (!Object.keys(wrong).length) return go(screen + 1);
    setTimeout(() => box.current?.querySelector<HTMLElement>("[data-current] [aria-invalid=true], [data-current] [data-wrong] input")?.focus());
  };

  if (result.state === "done") {
    return (
      <div ref={box} className="done">
        <h2 tabIndex={-1} data-news>{result.saved ? `Thank you, ${result.name.split(" ")[0]}. Your request is in.` : `Thank you, ${result.name.split(" ")[0]}. That’s the whole form.`}</h2>
        {result.saved ? (
          <>
            <p>A real company would call you within one working day. <strong>This one is invented, so nobody will.</strong> Your request was saved as a lead, and it is deleted within 24 hours.</p>
            {result.dashboard && <p className="actions"><a href={result.dashboard} className="button">See it in the owner&rsquo;s dashboard</a></p>}
          </>
        ) : <p>Your answers passed every check. <strong>Harrow &amp; Pike is an invented company, so nothing was sent or saved.</strong></p>}
        <p><Link href="/">Back to the home page</Link></p>
      </div>
    );
  }

  const field = (name: Field) => ({ id: name, name, value: values[name], onChange: (e: { target: { value: string } }) => set(name, e.target.value), "aria-invalid": errors[name] ? true : undefined, "aria-describedby": errors[name] ? `${name}-error` : undefined });
  const town = isZip(values.zip) ? townFor(values.zip) : undefined;

  return (
    <div ref={box}>
      <ol className="progress" aria-label="Progress">
        {["Roof", "Address", "You"].map((label, i) => <li key={label} aria-current={i === screen ? "step" : undefined} data-done={i < screen || undefined}>{label}</li>)}
      </ol>
      <form action={send} noValidate className="request" onSubmit={(e) => {
        // React clears a form after its action, which would untick the box when sending fails. So the action is started here.
        e.preventDefault();
        if (screen < 2) return next(); // Enter moves on from the first two screens. Only the last one sends.
        if (sending) return;
        const wrong = check(2, values), form = new FormData(e.currentTarget);
        setErrors(wrong);
        if (Object.keys(wrong).length) setTimeout(() => box.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
        else startTransition(() => send(form));
      }}>
        {result.state === "failed" && <p role="alert" tabIndex={-1} data-news className="failed">{result.message}</p>}
        <input type="hidden" name="submission" value={submission} />
        {office && <input type="hidden" name="office" value={office} />}
        <div className="trap" aria-hidden="true"><label>Leave this empty <input name="company" tabIndex={-1} autoComplete="off" /></label></div>

        <Screen n={0} screen={screen}>
          <Options name="service" legend="What does it need?" options={CHOICES} value={values.service} onChoose={(v) => set("service", v)} error={errors.service} />
          <Options name="urgency" legend="How soon?" options={URGENCIES} value={values.urgency} onChoose={(v) => set("urgency", v)} error={errors.urgency} />
        </Screen>
        <Screen n={1} screen={screen}>
          <Row name="street" label="Street and house number" error={errors.street}><input {...field("street")} autoComplete="address-line1" maxLength={120} /></Row>
          <div className="pair">
            <Row name="city" label="City or town" error={errors.city}><input {...field("city")} autoComplete="address-level2" maxLength={60} /></Row>
            <Row name="zip" label="ZIP code" error={errors.zip}><input {...field("zip")} autoComplete="postal-code" inputMode="numeric" maxLength={5} /></Row>
          </div>
          <p role="status" className="hint">{!isZip(values.zip) ? "We work in Columbus and ten towns around it." : town ? `Good, we work in ${town}.` : "This ZIP code is outside our usual area. Send it anyway, and we’ll say whether we can come."}</p>
        </Screen>
        <Screen n={2} screen={screen}>
          <Row name="name" label="Your name" error={errors.name}><input {...field("name")} autoComplete="name" maxLength={100} /></Row>
          <div className="pair">
            <Row name="phone" label="Phone" error={errors.phone}><input {...field("phone")} type="tel" autoComplete="tel" maxLength={30} /></Row>
            <Row name="email" label="Email (optional)" error={errors.email}><input {...field("email")} type="email" autoComplete="email" maxLength={200} /></Row>
          </div>
          <Row name="note" label="Anything we should know? (optional)" error={errors.note}><textarea {...field("note")} rows={3} maxLength={1000} /></Row>
          <div className="consent">
            <input type="checkbox" id="consent" name="consent" value="yes" checked={values.consent === "yes"} onChange={(e) => set("consent", e.target.checked ? "yes" : "")} aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? "consent-error" : undefined} />
            <label htmlFor="consent">Harrow &amp; Pike may use these details to contact me about this request. <Link href="/privacy" target="_blank">How we use them</Link></label>
            {errors.consent && <p id="consent-error" className="wrong">{errors.consent}</p>}
          </div>
        </Screen>

        <div className="moves">
          {screen > 0 && <button type="button" className="back" onClick={() => go(screen - 1)}>Back</button>}
          <button type="submit" className="button js-only" aria-disabled={sending}>{screen < 2 ? `Continue to ${screen ? "your details" : "the address"}` : sending ? "Sending…" : "Request the inspection"}</button>
          <noscript><button type="submit" className="button">Request the inspection</button></noscript>
        </div>
      </form>
    </div>
  );
}

function Screen({ n, screen, children }: { n: number; screen: number; children: ReactNode }) {
  return <div className="screen" data-current={n === screen || undefined}><h2 tabIndex={-1}>{TITLES[n]}</h2>{children}</div>;
}
function Row({ name, label, error, children }: { name: Field; label: string; error?: string; children: ReactNode }) {
  return <div className="row"><label htmlFor={name}>{label}</label>{children}{error && <p id={`${name}-error`} className="wrong">{error}</p>}</div>;
}
