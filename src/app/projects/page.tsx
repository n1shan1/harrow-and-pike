import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EXAMPLES } from "@/content/examples";

export const metadata: Metadata = { title: "Example projects", description: "Four example roofs in slate, copper, cedar and asphalt, and the detail that decides whether each one stays dry.", alternates: { canonical: "/projects" } };

export default function Projects() {
  return (
    <>
      <section className="page-top page-top-text wrap">
        <h1>Four roofs, and the detail that keeps each one dry</h1>
        <p className="lead">These are examples, drawn on a computer. A real company would show its own work here. We use them to explain what we look at first.</p>
      </section>
      <div className="wrap examples">
        {EXAMPLES.map((e, i) => (
          <article key={e.id} id={e.id}>
            <figure>
              <Image src={e.image} width={1600} height={1120} alt={e.alt} sizes="(min-width: 1000px) 60vw, 100vw" {...(i === 0 && { loading: "eager", fetchPriority: "high" })} />
              <figcaption>Example image, not a completed job.</figcaption>
            </figure>
            <div>
              <h2>{e.title}</h2>
              <dl><div><dt>Covering</dt><dd>{e.covering}</dd></div><div><dt>Roof</dt><dd>{e.roof}</dd></div></dl>
              <p>{e.watch}</p>
            </div>
          </article>
        ))}
      </div>
      <section className="field-slate close"><div className="wrap"><h2>What would we look at first on yours?</h2><p className="actions"><Link href="/inspection" className="button">Request an inspection</Link></p></div></section>
    </>
  );
}
