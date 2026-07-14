"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#modullar", label: "MODULLAR" },
  { href: "#jarayon", label: "JARAYON" },
  { href: "#yonalishlar", label: "YOʻNALISHLAR" },
  { href: "#mijozlar", label: "MIJOZLAR" },
  { href: "#aloqa", label: "ALOQA" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-grid transition-colors ${
        scrolled ? "bg-void/90 backdrop-blur" : "bg-void"
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 shrink-0">
          <span className="w-2 h-2 rounded-full bg-cyan node-blip" />
          <span className="font-display font-bold text-lg tracking-wider">
            Dior<span className="text-cyan">CARGO</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 font-mono text-[12px] tracking-wide text-text-dim">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-cyan transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#aloqa"
          className="hidden md:inline-flex items-center gap-2 border border-cyan/60 text-cyan font-mono text-xs tracking-wide px-4 py-2 hover:bg-cyan hover:text-void transition-colors"
        >
          [ SOʻROV.YUBORISH ]
        </a>

        <button
          aria-label="Menyuni ochish"
          className="md:hidden text-cyan p-2 -mr-2"
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-void border-t border-grid px-5 pb-5 pt-2 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-mono text-sm text-text-dim"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#aloqa"
            onClick={() => setOpen(false)}
            className="inline-flex justify-center border border-cyan text-cyan font-mono text-sm px-4 py-2.5"
          >
            [ SOʻROV.YUBORISH ]
          </a>
        </div>
      )}
    </header>
  );
}
