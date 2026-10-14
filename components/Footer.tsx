import Image from "next/image";
import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Businesses", href: "/business" },
  { label: "Careers", href: "#careers" },
  { label: "Media", href: "#media" },
  { label: "Company", href: "/company" },
] as const;

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-10 px-6 py-14 sm:px-10 lg:flex-row lg:items-start lg:justify-between lg:px-24 lg:py-16">
        <div className="max-w-sm">
          <Image
            src="/assets/logo-white.png"
            alt="ByRoice"
            width={669}
            height={237}
            className="h-9 w-auto"
          />
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            From Concept to Company. For Our Clients. For Ourselves.
          </p>
        </div>

        <div className="flex flex-col gap-8 lg:items-end">
          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-8 gap-y-3 lg:justify-end"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Links for Kiran Roice and Roice Strategies */}
          <div className="flex flex-wrap items-center gap-8 sm:gap-10 lg:justify-end">
            <a
              href="https://www.kiranroice.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center transition-opacity hover:opacity-100 opacity-75"
              title="Kiran Roice"
            >
              <img
                src="/assets/logos/kiranroice-logo.png"
                alt="Kiran Roice"
                className="h-12 sm:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </a>

            <a
              href="https://www.roicestrategies.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center transition-opacity hover:opacity-100 opacity-75"
              title="Roice Strategies"
            >
              <img
                src="/assets/logos/roice-strategies-logo.png"
                alt="Roice Strategies"
                className="h-12 sm:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 sm:px-10 lg:px-24">
        <p className="text-xs text-white/40">
          &copy; {new Date().getFullYear()} ByRoice. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
