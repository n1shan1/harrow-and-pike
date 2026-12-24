"use client";

import { PHONE } from "@/content/site";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return <div className="wrap prose"><h1>This page didn&rsquo;t load</h1><p className="lead">Try again. If it still fails, call <a href={PHONE.href}>{PHONE.text}</a>.</p><p className="actions"><button type="button" className="button" onClick={retry}>Try again</button></p></div>;
}
