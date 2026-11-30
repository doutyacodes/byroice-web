import Image from "next/image";
import PageLink from "@/components/PageLink";
import { SITE_NAV } from "@/lib/navigation";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-14 px-6 py-14 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:px-24 lg:py-16">
        <div className="lg:col-span-4">
          <Image
            src="/assets/logo-white.png"
            alt="ByRoice"
            width={669}
            height={237}
            className="h-9 w-auto"
          />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            From Concept to Company. For Our Clients. For Ourselves.
          </p>

          {/* Links for Kiran Roice and Roice Strategies */}
          <div className="mt-8 flex flex-wrap items-center gap-8 sm:gap-10">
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

        {/* Site map: the same structure as the navbar (lib/navigation.ts). */}
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-8"
        >
          {SITE_NAV.map((section) => (
            <div key={section.label}>
              <h2 className="text-sm font-semibold text-white">
                {section.href ? (
                  <PageLink
                    href={section.href}
                    className="transition-colors hover:text-[#FFE100]"
                  >
                    {section.label}
                  </PageLink>
                ) : (
                  section.label
                )}
              </h2>

              {section.children && (
                <ul className="mt-4 space-y-3">
                  {section.children.map((item) => (
                    <li key={item.label}>
                      {item.href ? (
                        <PageLink
                          href={item.href}
                          className="text-sm text-white/60 transition-colors hover:text-white"
                        >
                          {item.label}
                        </PageLink>
                      ) : (
                        // No page yet: shown, but not clickable.
                        <span className="text-sm text-white/30">{item.label}</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-white/10 px-6 py-6 sm:px-10 lg:px-24">
        <p className="text-xs text-white/40">
          &copy; {new Date().getFullYear()} ByRoice. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
