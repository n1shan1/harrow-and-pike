import type { Metadata } from "next";
import { MAKER } from "@/content/site";

export const metadata: Metadata = { title: "Privacy", description: "What this concept website stores, for how long, and what it doesn’t do.", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <div className="wrap prose">
      <h1>Privacy</h1>
      <p className="lead">This is a concept project for an invented company. Please don&rsquo;t send real details. If you do, this is what happens to them.</p>
      <h2>What the form stores</h2>
      <p>Your answers: what the roof needs, the address, your name, phone number, email and note. They go to a demo lead system that belongs to the maker of this site. If that system isn&rsquo;t connected, nothing is stored, and the last screen says so.</p>
      <h2>For how long</h2>
      <p>Requests are deleted within 24 hours. Nobody calls, writes to you or passes your details on.</p>
      <h2>In your browser</h2>
      <p>While you fill in the form, your answers stay in this browser tab, so that you can go back a screen. They are removed when you send the form or close the tab.</p>
      <h2>Limits against misuse</h2>
      <p>To stop floods of requests, your IP address is turned into a code that can&rsquo;t be read back. The code is deleted within a day.</p>
      <h2>What this site doesn&rsquo;t do</h2>
      <p>It sets no cookies, has no ads and doesn&rsquo;t measure visitors. The company that hosts a website usually keeps short technical logs.</p>
      <h2>Questions</h2>
      <p>Ask <a href={MAKER.href}>{MAKER.name}</a>, who made this site.</p>
    </div>
  );
}
