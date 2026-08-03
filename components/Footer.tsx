import Link from "next/link";

const PROGRAM_LINKS = [
  "Cricket Blast (5–8)",
  "Juniors (9–17)",
  "Girls Cricket",
  "Senior Men's",
  "Senior Women's",
  "Social / T20",
];

const CLUB_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Fees & Registration", href: "#fees" },
  { label: "Schedule", href: "#schedule" },
  { label: "News", href: "#news" },
  { label: "Register", href: "#join" },
];

const SOCIALS = [
  { icon: "📘", label: "Facebook", href: "https://facebook.com" },
  { icon: "📸", label: "Instagram", href: "https://instagram.com" },
  { icon: "🐦", label: "Twitter", href: "https://twitter.com" },
];

const CONTACT = [
  { icon: "📍", text: "Tarneit VIC 3029", href: null },
  { icon: "📧", text: "info@tarneitnorthcc.com.au", href: "mailto:info@tarneitnorthcc.com.au" },
  { icon: "📱", text: "0400 000 000", href: "tel:+61400000000" },
  { icon: "📘", text: "@TarneitNorthCC", href: "https://facebook.com" },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy pt-16 text-white/70">
      <div className="container-tncc grid grid-cols-1 gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold font-display text-lg leading-none tracking-wide text-navy">
              TNCC
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl tracking-wide text-white">
                Tarneit North Cricket Club
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                Melbourne&apos;s West
              </span>
            </span>
          </div>

          <p className="mt-5 max-w-xs text-sm leading-relaxed">
            A welcoming, competitive cricket community in the heart of Tarneit,
            Victoria. All ages. All abilities. One club.
          </p>

          <div className="mt-6 flex gap-3">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-base transition-colors hover:border-gold hover:bg-gold"
              >
                <span aria-hidden="true">{social.icon}</span>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-xl tracking-wide text-white">Programs</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {PROGRAM_LINKS.map((program) => (
              <li key={program}>
                <Link href="#programs" className="transition-colors hover:text-gold">
                  {program}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xl tracking-wide text-white">Club</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {CLUB_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition-colors hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xl tracking-wide text-white">Contact</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {CONTACT.map((item) => (
              <li key={item.text} className="flex items-start gap-2.5">
                <span aria-hidden="true">{item.icon}</span>
                {item.href ? (
                  <a href={item.href} className="transition-colors hover:text-gold">
                    {item.text}
                  </a>
                ) : (
                  <span>{item.text}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="container-tncc text-center text-xs leading-relaxed text-white/50">
          © 2026 Tarneit North Cricket Club · Tarneit, Victoria 3029 · Affiliated
          with Cricket Victoria · Western Region Cricket Association
        </p>
      </div>
    </footer>
  );
}
