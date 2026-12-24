"use client";

import Link from "next/link";
import { useState } from "react";
import { isZip, townFor } from "@/content/area";
import { PHONE } from "@/content/site";

export function ZipCheck() {
  const [zip, setZip] = useState("");
  const town = townFor(zip);
  return (
    <div className="zip">
      <label htmlFor="zip-check">Is your roof in our area?</label>
      <input id="zip-check" inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="ZIP code" value={zip} onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))} aria-describedby="zip-answer" />
      <p id="zip-answer" role="status">
        {!isZip(zip) ? "Type five digits." : town ? <>Yes, we work in {town}. <Link href={`/inspection?zip=${zip}`}>Request an inspection</Link></> : <>That&rsquo;s outside our usual area. Call <a href={PHONE.href}>{PHONE.text}</a> and we&rsquo;ll say whether we can come.</>}
      </p>
    </div>
  );
}
