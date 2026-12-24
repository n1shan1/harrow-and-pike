import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/content/services";
import { PHONE } from "@/content/site";

export function ServicePage({ service: s, children }: { service: Service; children?: React.ReactNode }) {
  return (
    <>
      <section className="page-top wrap">
        <div>
          <h1>{s.title}</h1>
          <p className="lead">{s.intro}</p>
          <p className="actions"><Link href={`/inspection?service=${s.key}`} className="button">Request an inspection</Link><a href={PHONE.href} className="call">Call {PHONE.text}</a></p>
        </div>
        <figure>
          <Image src={s.image} width={s.width} height={s.height} alt={s.alt} sizes="(min-width: 1000px) 52vw, 100vw" loading="eager" fetchPriority="high" />
          <figcaption>Example image, made on a computer.</figcaption>
        </figure>
      </section>
      <section className="field-slate">
        <div className="wrap signs">
          <h2>{s.signs.title}</h2>
          <ul>{s.signs.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </section>
      <section className="wrap section work">
        <h2>{s.work.title}</h2>
        <ol>{s.work.steps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </section>
      {children}
      <section className="wrap section honest">
        <h2>{s.honest.title}</h2>
        <div>{s.honest.text.map((t) => <p key={t}>{t}</p>)}</div>
      </section>
    </>
  );
}
