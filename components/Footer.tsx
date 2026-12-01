import Image from "next/image";
import PageLink from "@/components/PageLink";
import { SITE_NAV } from "@/lib/navigation";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-black pt-10">
      <div className="rounded-tr-[64px] bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black sm:rounded-tr-[100px]">
        <div className="mx-auto max-w-[1600px] px-6 pt-16 sm:px-10 lg:px-24 lg:pt-20">
          {/* Site map: the same structure as the navbar (lib/navigation.ts). */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-4">
            {SITE_NAV.map((section) => (
              <div key={section.label}>
                <h2 className="text-base uppercase tracking-wide text-black">
                  {section.href ? (
                    <PageLink href={section.href} className="transition-opacity hover:opacity-60">
                      {section.label}
                    </PageLink>
                  ) : (
                    section.label
                  )}
                </h2>

                {section.children && (
                  <ul className="mt-5 space-y-2.5">
                    {section.children.map((item) => (
                      <li key={item.label}>
                        {item.href ? (
                          <PageLink
                            href={item.href}
                            className="text-sm text-black/75 transition-colors hover:text-black"
                          >
                            {item.label}
                          </PageLink>
                        ) : (
                          // No page yet: shown, but not clickable.
                          <span className="text-sm text-black/35">{item.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>

          {/* Bottom bar: logo */}
          <div className="mt-16 border-t border-black/15 py-10">
            <Image
              src="/assets/logo-black.png"
              alt="ByRoice"
              width={669}
              height={238}
              className="h-8 w-auto"
            />
          </div>

          {/* Fine print */}
          <div className="flex flex-col gap-2 pb-8 text-xs text-black/60 sm:flex-row sm:items-center sm:justify-between">
            <p>From Concept to Company. For Our Clients. For Ourselves.</p>
            <p>&copy; {new Date().getFullYear()} ByRoice. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
