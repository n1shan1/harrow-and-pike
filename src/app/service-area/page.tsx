import type { Metadata } from "next";
import { AreaMap } from "@/components/map";
import { ZipCheck } from "@/components/zip-check";
import { TOWNS } from "@/content/area";

export const metadata: Metadata = { title: "Service area around Columbus, Ohio", description: "We work in Columbus, Dublin, Powell, Worthington, Westerville, New Albany, Gahanna, Reynoldsburg, Grove City, Upper Arlington and Hilliard. Check your ZIP code.", alternates: { canonical: "/service-area" } };

export default function ServiceArea() {
  return (
    <>
      <section className="field-slate area area-top">
        <div className="wrap area-grid">
          <div>
            <h1>Columbus, and ten towns around it</h1>
            <p className="lead">Close enough to come back the same day. Type your ZIP code to be sure.</p>
            <ZipCheck />
          </div>
          <AreaMap />
        </div>
      </section>
      <section className="wrap section towns">
        <h2>What we see on roofs here</h2>
        <ul>{TOWNS.map(({ name, note }) => <li key={name}><h3>{name}</h3><p>{note}</p></li>)}</ul>
      </section>
    </>
  );
}
