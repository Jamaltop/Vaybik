"use client";

import {
  CheckCircle2,
  Copy,
  Instagram,
  Mail,
  MapPin,
  Music,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { SectionReveal } from "@/components/ui/section-reveal";
import { SITE_CONFIG } from "@/config/site";
import { useLanguage } from "@/context/language-context";
import { ContactService } from "@/services/contact-service";
import { cn } from "@/shared/lib/cn";

export function ContactSection() {
  const { locale, t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  // Interactive Map Placeholder Controls
  const [mapZoom, setMapZoom] = useState<1 | 2>(1);
  const [showTransit, setShowTransit] = useState(true);

  const validate = () => {
    const next: typeof errors = {};
    if (name.trim().length < 2) {
      next.name = t.contact.errName;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = t.contact.errEmail;
    }
    if (message.trim().length < 10) {
      next.message = t.contact.errMessage;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || submitting) return;

    setSubmitting(true);
    try {
      const result = await ContactService.submit({ name, email, message });
      setSubmittedName(result.name);
      setName("");
      setEmail("");
      setMessage("");
      setErrors({});
      toast.success(t.contact.toastSent);
    } finally {
      setSubmitting(false);
    }
  };

  const copyCoordinates = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.coordinates);
      toast.success(t.contact.toastCopied);
    } catch {
      toast(`Coordinates: ${SITE_CONFIG.contact.coordinates}`);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="container">
        <SectionReveal>
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.24em] text-[#8D6847] uppercase">
              <span className="h-px w-8 bg-[#B08968]" />
              {t.contact.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#231A13] sm:text-5xl">
              {t.contact.headingMain}{" "}
              <span className="vaybik-text-gradient">
                {t.contact.headingAccent}
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5D4B3D] sm:text-base">
              {t.contact.lead}
            </p>
          </div>
        </SectionReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels & Interactive Map Placeholder */}
          <SectionReveal className="space-y-6 lg:col-span-6" delay={0.08}>
            {/* Contact Info Grid */}
            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="group vaybik-card rounded-2xl p-5 transition-all duration-300 hover:border-[#8D6847]/70"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B08968]/35 bg-[#F2E9DE] text-[#8D6847] transition-colors group-hover:bg-[#B08968] group-hover:text-white">
                  <Phone className="h-4 w-4" />
                </div>
                <p className="font-mono text-[10px] tracking-widest text-[#7A6554] uppercase">
                  {t.contact.phoneLabel}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#231A13]">
                  {SITE_CONFIG.contact.phoneDisplay}
                </p>
              </a>

              <a
                href={SITE_CONFIG.contact.emailHref}
                className="group vaybik-card rounded-2xl p-5 transition-all duration-300 hover:border-[#8D6847]/70"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B08968]/35 bg-[#F2E9DE] text-[#8D6847] transition-colors group-hover:bg-[#B08968] group-hover:text-white">
                  <Mail className="h-4 w-4" />
                </div>
                <p className="font-mono text-[10px] tracking-widest text-[#7A6554] uppercase">
                  {t.contact.emailLabel}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#231A13]">
                  {SITE_CONFIG.contact.email}
                </p>
              </a>

              <div className="vaybik-card rounded-2xl p-5 sm:col-span-2">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B08968]/35 bg-[#F2E9DE] text-[#8D6847]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] tracking-widest text-[#7A6554] uppercase">
                        {t.contact.locationLabel}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#231A13]">
                        {SITE_CONFIG.contact.coordinates}
                      </p>
                      <p className="mt-0.5 text-xs text-[#7A6554]">
                        {SITE_CONFIG.brand.openHours[locale]}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <a
                          href={SITE_CONFIG.contact.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full bg-[#B08968] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#8D6847]"
                        >
                          {t.contact.openInMaps}
                        </a>
                        <button
                          type="button"
                          onClick={copyCoordinates}
                          className="rounded-full border border-[#B08968]/40 bg-white px-3 py-1.5 text-xs font-semibold text-[#5D4B3D] hover:bg-[#F2E9DE]"
                        >
                          {t.contact.copyCoords}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#B08968]/35 bg-white px-5 py-4 transition-all hover:border-[#8D6847] hover:bg-[#F2E9DE]"
              >
                <div className="flex items-center gap-3">
                  <Instagram className="h-5 w-5 text-[#8D6847]" />
                  <div>
                    <p className="text-xs font-mono text-[#7A6554] uppercase">
                      Instagram
                    </p>
                    <p className="text-sm font-semibold text-[#231A13]">
                      {SITE_CONFIG.contact.instagramHandle}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#8D6847] transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </a>
              <a
                href={SITE_CONFIG.contact.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#B08968]/35 bg-white px-5 py-4 transition-all hover:border-[#8D6847] hover:bg-[#F2E9DE]"
              >
                <div className="flex items-center gap-3">
                  <Music className="h-5 w-5 text-[#8D6847]" />
                  <div>
                    <p className="text-xs font-mono text-[#7A6554] uppercase">
                      TikTok
                    </p>
                    <p className="text-sm font-semibold text-[#231A13]">
                      {SITE_CONFIG.contact.tiktokHandle}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#8D6847] transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </a>
            </div>

            {/* Interactive Map Placeholder */}
            <div className="hidden relative overflow-hidden rounded-3xl border border-[#B08968]/40 bg-[#231A13] p-5 shadow-[0_24px_60px_-24px_rgba(93,75,61,0.45)]">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Navigation className="h-4 w-4 text-[#B08968]" />
                  <span className="font-mono text-[11px] tracking-wider text-white uppercase">
                    Interactive District Map Placeholder
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowTransit((v) => !v)}
                    className={cn(
                      "rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase transition-colors cursor-pointer",
                      showTransit
                        ? "border-[#B08968] bg-[#5D4B3D]/70 text-white"
                        : "border-[#B08968]/30 bg-[#30241A] text-[#A5989D]",
                    )}
                  >
                    Transit
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapZoom((z) => (z === 1 ? 2 : 1))}
                    className="rounded-lg border border-[#B08968]/40 bg-[#30241A] px-2.5 py-1 font-mono text-[10px] text-[#E6D6DC] uppercase transition-colors hover:border-[#C8A882] cursor-pointer"
                  >
                    {mapZoom === 1 ? "Zoom +" : "Zoom -"}
                  </button>
                  <button
                    type="button"
                    onClick={copyCoordinates}
                    title="Copy coordinates"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#B08968]/40 bg-[#30241A] px-2.5 py-1 font-mono text-[10px] text-[#E6D6DC] uppercase transition-colors hover:border-[#C8A882] cursor-pointer"
                  >
                    <Copy className="h-3 w-3" />
                    <span>Coords</span>
                  </button>
                </div>
              </div>

              {/* Architectural Interactive SVG District Map */}
              <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-[#B08968]/30 bg-[#16110C]">
                <svg
                  viewBox="0 0 600 280"
                  role="img"
                  aria-label="Vaybik interactive location map placeholder"
                  className={cn(
                    "h-full w-full transition-transform duration-500",
                    mapZoom === 2 ? "scale-125" : "scale-100",
                  )}
                >
                  <title>Vaybik District Location Map</title>
                  {/* City Blocks Grid */}
                  <defs>
                    <pattern
                      id="city-grid"
                      width="48"
                      height="48"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 48 0 L 0 0 0 48"
                        fill="none"
                        stroke="#B08968"
                        strokeOpacity="0.18"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="600" height="280" fill="url(#city-grid)" />

                  {/* Main Avenues */}
                  <path
                    d="M0 110 L600 135 M160 0 L190 280 M415 0 L385 280 M0 215 L600 185"
                    stroke="#8D6847"
                    strokeWidth="6"
                  />
                  <path
                    d="M0 110 L600 135 M160 0 L190 280"
                    stroke="#B08968"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                  />

                  {/* Transit Radius & Stops */}
                  {showTransit && (
                    <g>
                      <circle
                        cx="300"
                        cy="126"
                        r="84"
                        fill="#5D4B3D"
                        fillOpacity="0.08"
                        stroke="#8D6847"
                        strokeOpacity="0.4"
                        strokeDasharray="5 5"
                      />
                      <circle
                        cx="176"
                        cy="118"
                        r="6"
                        fill="#111111"
                        stroke="#F4EEF0"
                        strokeWidth="2"
                      />
                      <text
                        x="130"
                        y="104"
                        fill="#D8C7CD"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        Metro • 4m walk
                      </text>
                      <circle
                        cx="401"
                        cy="196"
                        r="6"
                        fill="#111111"
                        stroke="#F4EEF0"
                        strokeWidth="2"
                      />
                      <text
                        x="414"
                        y="200"
                        fill="#D8C7CD"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        Parking
                      </text>
                    </g>
                  )}

                  {/* Vaybik Flagship Location Pin */}
                  <g transform="translate(300, 126)">
                    <circle r="24" fill="#B08968" fillOpacity="0.25" />
                    <circle
                      r="11"
                      fill="#5D4B3D"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <rect
                      x="-54"
                      y="-42"
                      width="108"
                      height="24"
                      rx="12"
                      fill="#111111"
                      stroke="#B08968"
                      strokeWidth="1.2"
                    />
                    <text
                      x="0"
                      y="-26"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight="700"
                    >
                      VAYBIK LOUNGE
                    </text>
                  </g>
                </svg>

                <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center justify-between text-[10px] font-mono text-[#A5989D]">
                  <span className="rounded-md bg-[#080808]/85 px-2 py-1 backdrop-blur-sm">
                    {SITE_CONFIG.contact.coordinates}
                  </span>
                  <span className="rounded-md border border-[#B08968]/35 bg-[#080808]/85 px-2 py-1 backdrop-blur-sm">
                    Ready for Google Maps Embed
                  </span>
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* Right: Working Contact Form */}
          <SectionReveal className="lg:col-span-6" delay={0.14}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="vaybik-card flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8"
            >
              <div>
                <h3 className="font-display text-2xl font-bold text-[#231A13]">
                  {t.contact.formTitle}
                </h3>
                <p className="mt-1.5 text-sm text-[#5D4B3D]">
                  {t.contact.formSub}
                </p>

                {submittedName && (
                  <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#B08968]/50 bg-[#F2E9DE] p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8D6847]" />
                    <div>
                      <p className="text-sm font-semibold text-[#231A13]">
                        {t.contact.thanksTitle.replace("{name}", submittedName)}
                      </p>
                      <p className="mt-0.5 text-xs text-[#5D4B3D]">
                        {t.contact.thanksSub}
                      </p>
                    </div>
                  </div>
                )}

                <div className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-wider text-[#5D4B3D] uppercase"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name)
                          setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder={t.contact.namePlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#B08968]/35 bg-white px-4 py-3.5 text-sm text-[#231A13] placeholder:text-[#7A6554] focus:border-[#8D6847] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#FF6B93]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold tracking-wider text-[#5D4B3D] uppercase"
                    >
                      {t.contact.emailFieldLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email)
                          setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder={t.contact.emailPlaceholder}
                      className="mt-2 w-full rounded-xl border border-[#B08968]/35 bg-white px-4 py-3.5 text-sm text-[#231A13] placeholder:text-[#7A6554] focus:border-[#8D6847] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#FF6B93]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold tracking-wider text-[#5D4B3D] uppercase"
                    >
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message)
                          setErrors((p) => ({ ...p, message: undefined }));
                      }}
                      placeholder={t.contact.messagePlaceholder}
                      className="mt-2 w-full resize-none rounded-xl border border-[#B08968]/35 bg-white px-4 py-3.5 text-sm text-[#231A13] placeholder:text-[#7A6554] focus:border-[#8D6847] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#FF6B93]">
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#B08968] px-6 py-4 text-xs font-semibold tracking-[0.18em] text-white uppercase shadow-[0_8px_24px_-6px_rgba(141,104,71,0.38)] transition-all hover:scale-[1.01] hover:bg-[#8D6847] disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" />
                <span>
                  {submitting ? t.contact.sendingBtn : t.contact.sendBtn}
                </span>
              </button>
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
