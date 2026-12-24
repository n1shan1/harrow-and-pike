import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <div className="wrap prose"><h1>There&rsquo;s a gap here</h1><p className="lead">This page has slipped off, or the address has a typing mistake.</p><p className="actions"><Link href="/" className="button">Go to the home page</Link></p></div>;
}
