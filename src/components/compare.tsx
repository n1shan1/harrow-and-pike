"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";

/** The same roof twice. A real slider moves the edge, so it works with a mouse, a finger and the arrow keys. */
export function Compare({ sizes = "(min-width: 1320px) 1240px, 100vw" }: { sizes?: string }) {
  const [at, setAt] = useState(50);
  return (
    <figure className="compare" style={{ "--at": `${at}%` } as CSSProperties}>
      <div className="compare-stage">
        <Image src="/images/renewed.webp" width={1700} height={1068} sizes={sizes} alt="The roof after: new dark shingles, a new copper collar around the pipe and a copper ridge" />
        <Image src="/images/worn.webp" width={1700} height={1068} sizes={sizes} alt="The roof before: shingles torn off, bare boards, moss along the courses and a rusted collar" className="compare-before" />
        <span className="compare-tag" data-side="before" aria-hidden="true" data-off={at < 14 || undefined}>Before</span>
        <span className="compare-tag" data-side="after" aria-hidden="true" data-off={at > 86 || undefined}>After</span>
        <span className="compare-edge" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24"><path d="M9 6 3 12l6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        <input type="range" min={0} max={100} value={at} onChange={(e) => setAt(Number(e.target.value))} aria-label="Move between before and after" aria-valuetext={`${at}% before, ${100 - at}% after`} />
      </div>
      <figcaption>Example images, made on a computer. This is not a roof we worked on.</figcaption>
    </figure>
  );
}
