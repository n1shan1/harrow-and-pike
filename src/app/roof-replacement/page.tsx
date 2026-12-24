import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";
import { Layers } from "@/components/layers";
import { SERVICE_PAGES } from "@/content/services";

const service = SERVICE_PAGES.replacement;
export const metadata: Metadata = { title: "Roof replacement in Columbus, Ohio", description: service.description, alternates: { canonical: service.path } };

export default function Page() {
  return (
    <ServicePage service={service}>
      <section className="wrap section">
        <div className="section-head"><h2>The six layers we build</h2><p>Every one of them is new, whatever covering you choose.</p></div>
        <Layers />
      </section>
    </ServicePage>
  );
}
