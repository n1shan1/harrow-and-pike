import type { Metadata } from "next";
import { RequestForm } from "@/components/request-form";
import { isZip, townFor } from "@/content/area";
import { SERVICES, URGENCIES } from "@/content/services";
import { PHONE } from "@/content/site";

export const metadata: Metadata = { title: "Request an inspection", description: "Ask for a free roof inspection in Columbus, Ohio. Three short screens, less than a minute.", alternates: { canonical: "/inspection" } };

export default async function Inspection({ searchParams }: PageProps<"/inspection">) {
  const asked = await searchParams;
  const one = (name: string) => (typeof asked[name] === "string" ? asked[name] : "");
  const service = one("service") in SERVICES ? one("service") : "", urgency = one("urgency") in URGENCIES ? one("urgency") : "", zip = isZip(one("zip")) ? one("zip") : "";
  return (
    <div className="wrap inspection">
      <div>
        <h1>Request an inspection</h1>
        <p className="lead">It&rsquo;s free. If water is coming in now, call <a href={PHONE.href}>{PHONE.text}</a>.</p>
        <p className="concept-note"><strong>This is a concept project.</strong> The company is invented, so please don&rsquo;t send real details. A made-up name and a number like (614) 555-0123 work fine.</p>
      </div>
      <RequestForm start={service && urgency ? 1 : 0} first={{ service, urgency, zip, city: townFor(zip) ?? "" }} office={one("office") || undefined} />
      <noscript><style>{`.screen{display:block!important}.js-only,.progress{display:none!important}`}</style></noscript>
    </div>
  );
}
