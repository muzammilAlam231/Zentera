import Link from "next/link";
import { contact, navLinks } from "@/data/site";

export default function FooterSection() {
  return (
    <footer id="section-3" className="section-contained pb-10 pt-8">
      <div className="glass-panel glass-panel-contained mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold md:text-3xl">Shaping the Next Era of Creativity</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
              Zentera is your partner for branding, social media, and creative production in
              Rawalpindi and beyond.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/45">
              Navigate
            </h4>
            <ul className="mt-4 space-y-2">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/45">
              Contact
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li>
                <Link href={`tel:${contact.phoneE164}`} className="hover:text-white">
                  {contact.phone}
                </Link>
              </li>
              <li>
                <Link href={`mailto:${contact.email}`} className="hover:text-white">
                  {contact.email}
                </Link>
              </li>
              <li>
                <Link href={contact.instagram} target="_blank" className="hover:text-white">
                  Instagram
                </Link>
              </li>
              <li>
                <Link href={contact.whatsapp} target="_blank" className="hover:text-white">
                  WhatsApp
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Zentera. All rights reserved.</p>
          <p>{contact.address}</p>
        </div>
      </div>
    </footer>
  );
}
