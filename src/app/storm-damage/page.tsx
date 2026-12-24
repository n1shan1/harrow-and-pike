import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";
import { Compare } from "@/components/compare";
import { SERVICE_PAGES } from "@/content/services";

const service = SERVICE_PAGES.storm;
export const metadata: Metadata = { title: "Storm damage roof repair in Columbus, Ohio", description: service.description, alternates: { canonical: service.path } };

export default function Page() {
  return (
    <ServicePage service={service}>
      <section className="wrap section">
        <div className="section-head"><h2>What a storm leaves, and what we leave</h2><p>Drag the edge to compare the same roof before and after.</p></div>
        <Compare />
      </section>
    </ServicePage>
  );
}
