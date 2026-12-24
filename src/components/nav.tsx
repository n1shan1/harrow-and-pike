"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { PAGES } from "@/content/site";

/** Links in a row on wide screens. On small ones the same links open from a button. */
export function Nav() {
  const path = usePathname();
  const menu = useRef<HTMLDivElement>(null);
  const links = PAGES.map(([href, name]) => <li key={href}><Link href={href} aria-current={path === href ? "page" : undefined} onClick={() => menu.current?.matches(":popover-open") && menu.current.hidePopover()}>{name}</Link></li>);
  return (
    <>
      <nav aria-label="Main" className="nav-row"><ul>{links}</ul></nav>
      <button type="button" className="menu-button" popoverTarget="menu">Menu</button>
      <div id="menu" ref={menu} popover="auto" className="menu">
        <nav aria-label="Menu"><ul>{links}</ul></nav>
        <button type="button" className="menu-close" popoverTarget="menu" popoverTargetAction="hide">Close menu</button>
      </div>
    </>
  );
}
