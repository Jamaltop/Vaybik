"use client";

import { Instagram, Mail, MapPin, Music, Phone } from "lucide-react";
import { VaybikLogo } from "@/components/ui/vaybik-logo";
import { SITE_CONFIG } from "@/config/site";
import { useLanguage } from "@/context/language-context";

export default function Footer() {
  const { locale, t } = useLanguage();
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.getElementById(href.slice(1));
      if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="relative border-t border-[#B08968]/30 bg-[#F2E9DE] pt-16 pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B08968]/70 to-transparent"
      />

      <div className="container">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-5">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Vaybik back to top"
              className="inline-block text-left cursor-pointer"
            >
              <VaybikLogo size="lg" />
            </button>
            <p className="max-w-sm text-sm leading-relaxed text-[#5D4B3D]">
              {t.footer.tagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#B08968]/40 bg-white px-3.5 py-1.5 font-mono text-[11px] text-[#5D4B3D]">
              <span className="h-2 w-2 rounded-full bg-[#8D6847]" />
              <span>{SITE_CONFIG.brand.openHours[locale]}</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-[#8D6847] uppercase">
              {t.footer.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[...SITE_CONFIG.navLinks].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="text-sm text-[#5D4B3D] transition-colors hover:text-[#231A13]"
                  >
                    {link.label[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold tracking-[0.2em] text-[#8D6847] uppercase">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#5D4B3D]">
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#231A13]"
                >
                  <Phone className="h-4 w-4 text-[#8D6847]" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#231A13]"
                >
                  <Mail className="h-4 w-4 text-[#8D6847]" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8D6847]" />
                <span>{SITE_CONFIG.contact.coordinates}</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-3">
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vaybik Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B08968]/45 bg-white text-[#8D6847] transition-all hover:border-[#8D6847] hover:bg-[#B08968] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.contact.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vaybik TikTok"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B08968]/45 bg-white text-[#8D6847] transition-all hover:border-[#8D6847] hover:bg-[#B08968] hover:text-white"
              >
                <Music className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Required Developer Credit */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#B08968]/25 pt-7 text-center text-xs text-[#7A6554] sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} Vaybik. {t.footer.rights}
          </p>

          <p className="text-[#5D4B3D]">
            {t.footer.creditPrefix}{" "}
            <a
              href={SITE_CONFIG.developer.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#231A13] underline decoration-[#B08968] decoration-2 underline-offset-4 transition-colors hover:text-[#8D6847] hover:decoration-[#8D6847]"
            >
              {SITE_CONFIG.developer.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
