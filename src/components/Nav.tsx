"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const links = ["Home", "Projects", "Skills", "About", "Contact"];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links.map((link) => document.getElementById(link.toLowerCase()));
    const update = () => {
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = sections.filter((section) => section && section.getBoundingClientRect().top <= 120);
      const about = document.getElementById("about");
      const atAbout = window.location.hash === "#about" && about && about.getBoundingClientRect().top >= 0;
      setActive(end ? (atAbout ? "about" : "contact") : current.at(-1)?.id ?? "home");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  return (
    <header className="masthead"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap nav-bar">
        <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Nobil S. home">
          <svg width="34" height="32" viewBox="0 0 34 32" fill="currentColor" aria-hidden="true">
            <path d="M1 29 7 3h7L8 29zM20 29l6-26h7l-6 26z"/>
            <path d="m7 3 13 26h7L14 3z"/>
          </svg>
          NOBIL S.
        </a>
        <a className="availability" href="#contact" onClick={() => setOpen(false)}>Open to work</a>
        <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"}
          ref={toggle} aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main" id="navigation" className={open ? "expanded" : ""}>
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}
              aria-current={active === link.toLowerCase() ? "location" : undefined}>
              {link}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
