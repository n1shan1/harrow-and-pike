import type { Metadata } from "next";
import { ServicePage } from "@/components/service-page";
import { SERVICE_PAGES } from "@/content/services";

const service = SERVICE_PAGES.repair;
export const metadata: Metadata = { title: "Roof repair in Columbus, Ohio", description: service.description, alternates: { canonical: service.path } };

export default function Page() {
  return <ServicePage service={service} />;
}
