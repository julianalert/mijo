"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#le-soir", label: "Le soir" },
  { href: "#comment", label: "Comment ça marche" },
  { href: "#sauces", label: "Les sauces" },
  { href: "#box", label: "Les box" },
  { href: "#questions", label: "Questions" },
];

/** Nav collante ; un filet apparaît dès qu'on a défilé. */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={scrolled ? "nav scrolled" : "nav"} aria-label="Navigation principale">
      <div className="wrap">
        <a href="#top" aria-label="MIJO, retour en haut">
          <span className="logo" role="img" aria-label="MIJO" />
        </a>
        <ul>
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a className="btn solid" href="#box">
          Composer ma box
        </a>
      </div>
    </nav>
  );
}
