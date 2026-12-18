import Link from "next/link";
import { LogoWordmark } from "@/components/ui/Logo";

// Global footer (spec §2, GLOBAL — Footer)
const columns = [
  {
    title: "Services",
    links: [
      ["Managed Detection & Response", "/services#mdr"],
      ["Zero-Trust Architecture", "/services#zero-trust"],
      ["Cloud Security Posture", "/services#cloud-posture"],
      ["Compliance & Assurance", "/services#compliance"],
      ["IR Retainers", "/services#ir-retainer"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Case Studies", "/case-studies"],
      ["Contact", "/contact"],
      ["Careers", "/about"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy Policy", "/privacy"],
      ["Terms of Service", "/terms"],
      ["Security.txt", "/terms"],
      ["Responsible Disclosure", "/terms"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-deep">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-[clamp(1.25rem,5vw,4rem)] py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-5">
          <Link href="/" aria-label="CX Network — home">
            <LogoWordmark />
          </Link>
          <p className="max-w-[34ch] text-sm leading-relaxed text-ink-2">
            <span className="text-ink">Connect beyond limits.</span> Managed
            security operations — defending teams, clouds, and endpoints in
            every time zone.
          </p>
          <p className="mono-label text-ink-3">EST. 2019 · SEATTLE, WA · WORLDWIDE</p>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title} className="flex flex-col gap-4">
            <h3 className="mono-label text-ink-3">{col.title}</h3>
            <ul className="flex flex-col gap-3">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-ink-2 transition-colors duration-200 hover:text-accent"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-hairline">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-[clamp(1.25rem,5vw,4rem)] py-6 md:flex-row">
          <p className="mono-label text-ink-3">
            © 2026 CX NETWORK, INC. · ALL RIGHTS RESERVED
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden />
              <span className="mono-label text-ink-3">
                ALL SYSTEMS OPERATIONAL
              </span>
            </span>
            <div className="flex items-center gap-3">
              {[
                ["LI", "https://www.linkedin.com", "LinkedIn"],
                ["GH", "https://github.com", "GitHub"],
                ["X", "https://x.com", "X"],
              ].map(([short, href, name]) => (
                <a
                  key={short}
                  href={href}
                  aria-label={name}
                  className="mono-label flex size-8 items-center justify-center border border-hairline text-ink-3 transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                  {short}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
