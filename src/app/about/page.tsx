import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MAKER } from "@/content/site";

export const metadata: Metadata = { title: "About us", description: "Harrow & Pike is an invented roofing company with three rules: look first, write it down, and say so when nothing needs doing.", alternates: { canonical: "/about" } };

export default function About() {
  return (
    <>
      <section className="page-top wrap">
        <div>
          <h1>We&rsquo;d rather tell you to wait than sell you a roof</h1>
          <p className="lead">Caleb Harrow lays slate. Nora Pike runs the office and answers the phone. They started with one ladder and one rule: nobody pays for work the roof doesn&rsquo;t need.</p>
        </div>
        <figure>
          <Image src="/images/detail-eave.webp" width={1500} height={1072} alt="Copper snow guards in three rows above a half-round copper gutter" sizes="(min-width: 1000px) 52vw, 100vw" loading="eager" fetchPriority="high" />
          <figcaption>Example image, made on a computer.</figcaption>
        </figure>
      </section>
      <section className="field-slate"><div className="wrap signs"><h2>Three rules</h2><ul><li>We look before we quote. No prices from the street or from a satellite photo.</li><li>We write it down. You get the same photos and notes that we use.</li><li>We say when nothing needs doing. Then we tell you what to watch.</li></ul></div></section>
      <section className="wrap section honest">
        <h2>Is this a real company?</h2>
        <div>
          <p>No. Harrow &amp; Pike, Caleb and Nora are invented. This website is a concept project that shows how a roofing company could present itself and take requests.</p>
          <p>That&rsquo;s why you won&rsquo;t find reviews, license numbers or awards here. On a real site, this is where the verified ones would go.</p>
          <p>It was designed and built by <a href={MAKER.href}>{MAKER.name}</a>. <Link href="/projects">See the example roofs</Link>.</p>
        </div>
      </section>
    </>
  );
}
