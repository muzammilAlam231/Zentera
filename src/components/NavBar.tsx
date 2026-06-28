"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { contact, navLinks } from "@/data/site";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-black/70 backdrop-blur-md border-b border-white/10" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          <Link href="#home" className="block shrink-0" onClick={closeMenu}>
            <Image
              src="/zentera-logo.png"
              alt="Zentera"
              width={120}
              height={120}
              className="h-10 w-auto md:h-12"
              priority
            />
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full border border-[#3b82f6]/50 bg-[#3b82f6]/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#3b82f6]/25 sm:flex"
            >
              <i className="ri-whatsapp-line text-[#3b82f6]" />
              Get a quote
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(open => !open)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xl text-white md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <i className={menuOpen ? "ri-close-line" : "ri-menu-3-line"} />
            </button>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-black/90 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex h-full flex-col justify-between px-8 pb-10 pt-28">
          <div className="flex flex-col gap-6">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="text-4xl font-light text-white"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="space-y-4 border-t border-white/10 pt-6">
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-lg text-white"
            >
              <i className="ri-whatsapp-line text-[#25D366]" />
              WhatsApp us
            </a>
            <a href={`tel:${contact.phoneE164}`} className="block text-white/70">
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="block text-white/70">
              {contact.email}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
