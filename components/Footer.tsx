import Image from "next/image";
import PageLink from "@/components/PageLink";
import { SITE_NAV } from "@/lib/navigation";
import { InstagramIcon, LinkedInIcon, XIcon, YouTubeIcon } from "@/components/SocialIcons";

/** Social profiles; one without an href is shown faded until it has a link. */
const SOCIAL_LINKS = [
  { label: "Instagram", href: undefined, Icon: InstagramIcon },
  { label: "X", href: undefined, Icon: XIcon },
  { label: "YouTube", href: "https://www.youtube.com/@byroice", Icon: YouTubeIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/byroice", Icon: LinkedInIcon },
];

export default function Footer() {
  return (
    <footer className="relative z-10 bg-black pt-10">
      <div className="rounded-tr-[64px] bg-[linear-gradient(230deg,#CCC7C5_37%,#9C9795)] text-black sm:rounded-tr-[100px]">
        <div className="mx-auto max-w-[1600px] px-6 pt-16 sm:px-10 lg:px-24 lg:pt-20">
          {/* Site map: the same structure as the navbar (lib/navigation.ts). */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
            {SITE_NAV.map((section) => {
              const items =
                section.groups?.flatMap((group) => group.items) ?? section.children ?? [];

              return (
                <div key={section.label}>
                  <h2 className="text-base uppercase tracking-wide text-black">
                    {/* Only a section without sub-links (Our Work) links its heading. */}
                    {section.href && items.length === 0 ? (
                      <PageLink href={section.href} className="transition-opacity hover:opacity-60">
                        {section.label}
                      </PageLink>
                    ) : (
                      section.label
                    )}
                  </h2>

                  {items.length > 0 && (
                    <ul className="mt-5 space-y-2.5">
                      {items.map((item) => (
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
              );
            })}
          </nav>

          {/* Bottom bar: logo and tagline, social icons */}
          <div className="mt-16 flex flex-col gap-8 border-t border-black/15 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Image
                src="/assets/logo-black.png"
                alt="ByRoice"
                width={669}
                height={238}
                className="h-8 w-auto"
              />
              <p className="mt-3 text-sm text-black/70">
                From Concept to Company. For Our Clients. For Ourselves.
              </p>
            </div>

            <ul className="flex items-center gap-6">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`ByRoice on ${label}`}
                      className="block text-black transition-opacity hover:opacity-60"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  ) : (
                    // No profile link yet: shown faded and not clickable.
                    <span title={`${label} (coming soon)`} className="block cursor-default text-black/30">
                      <Icon className="h-5 w-5" />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Fine print: legal entity and copyright */}
          <div className="flex flex-col gap-3 pb-8 text-xs leading-relaxed text-black/60 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
            <div>
              <p>
                ByRoice is the trading name of Doutya Private Limited, a company incorporated in India under the Companies Act, 2013.
              </p>
              <p>CIN: U72900KL2020PTC062091.</p>
            </div>
            <p className="shrink-0">&copy; {new Date().getFullYear()} ByRoice. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
