import Image from "next/image";
import type { CSSProperties } from "react";
import { LAYERS } from "@/content/materials";

const SIZES = "(min-width: 1000px) 56vw, 100vw";
const shared = { width: 1400, height: 1120, sizes: SIZES } as const;

/**
 * A roof that is built while you scroll. Each step of the text drives one layer, in CSS alone.
 * Without scroll-driven animation, or with reduced motion, the finished piece stands still.
 */
export function Layers() {
  return (
    <div className="layers">
      <div className="layers-stage">
        <Image {...shared} src="/images/layer-6.webp" className="layer-done" alt="A piece of slate roof cut open on one side. From right to left you see bare boards, black membrane, gray underlayment, copper edges, then slates and a copper ridge." />
        <div className="layers-build" aria-hidden="true">
          <Image {...shared} src="/images/layer-1.webp" alt="" />
          {[2, 3, 4, 5, 6].map((n) => (
            <div key={n} style={{ "--line": `--layer-${n}` } as CSSProperties}>
              <Image {...shared} src={`/images/falling-${n}.webp`} alt="" className="layer-falling" />
              <Image {...shared} src={`/images/layer-${n}.webp`} alt="" className="layer-landed" />
            </div>
          ))}
        </div>
      </div>
      <ol className="layers-text">
        {LAYERS.map(({ name, text }, i) => (
          <li key={name} style={{ "--line": `--layer-${i + 1}` } as CSSProperties}><h3>{name}</h3><p>{text}</p></li>
        ))}
      </ol>
    </div>
  );
}
