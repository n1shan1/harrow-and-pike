import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Compare } from "@/components/compare";
import { FirstScreen } from "@/components/first-screen";
import { Layers } from "@/components/layers";
import { AreaMap } from "@/components/map";
import { HeroRoof } from "@/components/picture";
import { ZipCheck } from "@/components/zip-check";
import { MATERIALS } from "@/content/materials";
import { QUESTIONS, STEPS } from "@/content/questions";
import { SERVICE_PAGES } from "@/content/services";
import { PHONE } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const FACTS = [["life", "Lasts"], ["weight", "Weight per 100 sq ft"], ["cost", "Cost"], ["upkeep", "Upkeep"], ["good", "Good to know"], ["honest", "Before you choose it"]] as const;

export default function Home() {
  return (
    <>
      <section className="hero">
        <HeroRoof />
        <div className="hero-copy">
          <h1>Find out what your roof needs. And what it doesn&rsquo;t.</h1>
          <p className="lead">We repair and replace roofs in Columbus, Ohio and ten towns around it. The inspection is free, and the answer comes in writing.</p>
          <p className="actions"><Link href="/inspection" className="button">Request an inspection</Link><a href={PHONE.href} className="call">Call {PHONE.text}</a></p>
        </div>
      </section>

      <section className="field-slate services" aria-labelledby="services">
        <div className="wrap">
          <h2 id="services">Fix it, renew it, or make it safe tonight</h2>
          <ul className="course">
            {Object.values(SERVICE_PAGES).map((s) => (
              <li key={s.path}>
                <Link href={s.path}>
                  <Image src={s.key === "replacement" ? "/images/material-slate.webp" : s.image} width={s.key === "replacement" ? 1000 : s.width} height={s.key === "replacement" ? 1150 : s.height} alt="" sizes="(min-width: 900px) 40vw, 100vw" />
                  <span><strong>{s.name}</strong>{s.short}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section before-after" aria-labelledby="compare">
        <div className="section-head">
          <h2 id="compare">Same roof, before and after</h2>
          <p>Drag the edge. The damage isn&rsquo;t only where shingles are missing: look at the pipe, the moss and the lifted rows.</p>
        </div>
        <Compare />
      </section>

      <section className="field-slate after-you-ask" aria-labelledby="steps">
        <div className="wrap">
          <h2 id="steps">What happens after you ask</h2>
          <ol className="slope">{STEPS.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>

      <section className="section" aria-labelledby="layers">
        <div className="wrap section-head">
          <h2 id="layers">You see one layer. Your roof has six.</h2>
          <p>When a roof leaks, the problem is often one of the layers you can&rsquo;t see. This is how we build it, from the boards up.</p>
        </div>
        <div className="wrap"><Layers /></div>
        <div className="wrap materials">
          <div className="section-head">
            <h2>Four coverings, compared honestly</h2>
            <p>Typical figures for homes. Slope, shade and attic air change them, which is why we look before we recommend.</p>
          </div>
          <div className="material-grid">
            {MATERIALS.map((m) => (
              <article key={m.key}>
                <Image src={m.image} width={1000} height={1150} alt={m.alt} sizes="(min-width: 1000px) 25vw, (min-width: 600px) 50vw, 100vw" />
                <h3>{m.name}</h3>
                <dl>{FACTS.map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{m[key]}</dd></div>)}</dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="field-slate area" aria-labelledby="area">
        <div className="wrap area-grid">
          <div>
            <h2 id="area">We stay within half an hour of Columbus</h2>
            <p className="lead">So we can be back the same day if something isn&rsquo;t right.</p>
            <ZipCheck />
            <p><Link href="/service-area">See all the towns</Link></p>
          </div>
          <AreaMap />
        </div>
      </section>

      <section className="wrap section questions" aria-labelledby="questions">
        <h2 id="questions">Common questions</h2>
        <div>{QUESTIONS.map(([q, a]) => <details key={q} name="questions"><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <section className="field-slate ask" aria-labelledby="ask">
        <div className="wrap">
          <div>
            <h2 id="ask">Request an inspection</h2>
            <p className="lead">Three short screens, less than a minute. If water is coming in now, call <a href={PHONE.href}>{PHONE.text}</a>.</p>
          </div>
          <FirstScreen />
        </div>
      </section>
    </>
  );
}
