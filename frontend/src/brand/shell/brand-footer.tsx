"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { cn, getWhatsAppUrl } from "@/lib/utils";
import { toast } from "sonner";
import { Logo } from "@/components/branding/logo";
import { SITE_CONFIG } from "@/lib/constants";
import { services, blogPosts } from "@/data/cms";
import { LOCAL_SEO_PAGES } from "@/lib/local-seo-pages";
import { LOCATION_PAGES } from "@/lib/location-pages";
import { analytics } from "@/lib/analytics";
import { submitInquiry } from "@/lib/inquiry-client";
import { EMAIL_ERROR, isValidEmail } from "@/lib/inquiry";
import { openCookieSettings } from "@/lib/consent";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/gallery", label: "Gallery" },
  { href: "/pricing", label: "Pricing" },
  { href: "/why-nexyyra", label: "Why Nexyyra" },
  { href: "/faqs", label: "FAQs" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
  { href: "/book-event", label: "Get a Free Proposal" },
] as const;

const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/refund", label: "Refund Policy" },
  { href: "/company", label: "Company Information" },
  { href: "/sitemap", label: "Sitemap" },
] as const;

const FOOTER_DISCOVERY_GROUPS = [
  {
    title: "Services",
    links: services.map((service) => ({ href: `/services/${service.slug}`, label: service.title })),
  },
  {
    title: "Locations",
    links: LOCATION_PAGES.map((location) => ({
      href: `/locations/${location.slug}`,
      label: location.city,
    })),
  },
  {
    title: "Guides",
    links: blogPosts.slice(-6).map((post) => ({ href: `/blog/${post.slug}`, label: post.title })),
  },
  {
    title: "Planning in Pune",
    links: LOCAL_SEO_PAGES.map((page) => ({ href: `/${page.slug}`, label: page.title })),
  },
] as const;

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.75a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
    </svg>
  );
}

/** Instagram is the only verified profile; WhatsApp is a direct line, not a feed. */
const SOCIAL_LINKS = [
  {
    href: SITE_CONFIG.social.instagram,
    label: "Instagram",
    ariaLabel: "Nexyyra Events on Instagram",
    icon: InstagramIcon,
  },
  {
    href: getWhatsAppUrl(),
    label: "WhatsApp",
    ariaLabel: "Message Nexyyra Events on WhatsApp",
    icon: MessageCircle,
  },
] as const;

function SocialIconLink({
  href,
  ariaLabel,
  icon: Icon,
}: {
  href: string;
  ariaLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="lux-social transition-transform hover:-translate-y-0.5 hover:scale-105 active:scale-95"
    >
      <Icon className="h-5 w-5" />
    </a>
  );
}

function FooterNewsletter() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!isValidEmail(value)) {
      setError(EMAIL_ERROR);
      setWhatsappUrl(null);
      return;
    }
    setError(null);
    setWhatsappUrl(null);
    setSubmitting(true);
    analytics.ctaClick("newsletter_subscribe", "footer");
    const result = await submitInquiry({ source: "newsletter", email: value, company_website: honeypot });
    setSubmitting(false);
    if (result.ok) {
      toast.success("You're subscribed — planning notes will land in your inbox.");
      setEmail("");
    } else {
      setError(result.fieldErrors?.email ?? result.message);
      setWhatsappUrl(result.whatsappUrl);
    }
  };

  return (
    <div>
      <form className="lux-newsletter" onSubmit={onSubmit}>
        {/* Honeypot — invisible to people, filled only by bots. */}
        <input
          type="text"
          name="company_website"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="sr-only"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <label htmlFor="footer-newsletter" className="sr-only">Your email address</label>
        <input
          id="footer-newsletter"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          className="lux-newsletter__input"
          autoComplete="email"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "footer-newsletter-error" : undefined}
        />
        <button
          type="submit"
          disabled={submitting}
          className="lux-newsletter__btn tap-target disabled:opacity-60"
          aria-label="Join the newsletter"
        >
          <ArrowRight className={submitting ? "h-4 w-4 animate-pulse" : "h-4 w-4"} aria-hidden="true" />
        </button>
      </form>
      {error && (
        <p id="footer-newsletter-error" role="alert" className="mt-2 text-xs text-red-400">
          {error}
          {whatsappUrl && (
            <>
              {" "}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              >
                Reach us on WhatsApp instead
              </a>
            </>
          )}
        </p>
      )}
    </div>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="lux-footer__heading">{children}</h2>;
}

/**
 * Collapsible footer section — dropdown-style link groups.
 * Collapsed by default on every viewport; links remain in the DOM for SEO.
 */
function FooterSection({
  title,
  ariaLabel,
  children,
}: {
  title: string;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const bodyId = useId();

  return (
    <nav
      className={cn("lux-footer-acc", open && "is-open")}
      aria-label={ariaLabel ?? title}
    >
      <h2 className="lux-footer__heading lux-footer-acc__heading">
        <button
          type="button"
          className="lux-footer-acc__trigger tap-target"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={() => setOpen((v) => !v)}
        >
          {title}
          <ChevronDown className="lux-footer-acc__chevron" aria-hidden="true" />
        </button>
      </h2>
      <div id={bodyId} className="lux-footer-acc__body">
        <div className="lux-footer-acc__inner">{children}</div>
      </div>
    </nav>
  );
}

export function BrandFooter() {
  const pathname = usePathname();

  if (pathname.startsWith("/dashboard") || pathname.startsWith("/admin")) return null;

  const telHref = `tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`;
  const mailHref = `mailto:${SITE_CONFIG.email}`;

  return (
    <footer className="lux-footer" role="contentinfo">
      <div className="brand-container">
        <div className="lux-footer__grid">
          <div className="lux-footer__brand">
            <Logo variant="footer" href="/" />
            <p className="lux-footer__tagline">
              {SITE_CONFIG.tagline}
            </p>
            <div className="lux-footer__socials">
              {SOCIAL_LINKS.map((s) => (
                <SocialIconLink key={s.label} {...s} />
              ))}
            </div>
          </div>

          <div className="lux-footer__col">
            <FooterSection title="On This Site" ariaLabel="Site pages">
              <ul className="lux-footer__list">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="lux-footer__link">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </FooterSection>
          </div>

          <div className="lux-footer__col">
            <FooterHeading>Reach Us</FooterHeading>
            <ul className="lux-footer__contact">
              <li>
                <a href={telHref} className="lux-footer__link">
                  <Phone className="h-4 w-4 text-[var(--lux-gold)]" aria-hidden /> {SITE_CONFIG.phone}
                </a>
              </li>
              <li>
                <a href={mailHref} className="lux-footer__link">
                  <Mail className="h-4 w-4 text-[var(--lux-gold)]" aria-hidden /> {SITE_CONFIG.email}
                </a>
              </li>
              <li className="lux-footer__contact-item">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--lux-gold)]" aria-hidden /> Registered office: {SITE_CONFIG.streetAddress}, {SITE_CONFIG.city}, {SITE_CONFIG.region} {SITE_CONFIG.postalCode}
              </li>
              <li className="lux-footer__contact-item">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--lux-gold)]" aria-hidden /> {SITE_CONFIG.branchOffice}
              </li>
            </ul>
          </div>

          <div className="lux-footer__col">
            <FooterHeading>Newsletter</FooterHeading>
            <p className="lux-footer__tagline">Planning ideas and checklists, sent now and then.</p>
            <FooterNewsletter />
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--lux-border)] pt-8">
          <div className="grid gap-x-8 gap-y-4 md:grid-cols-2 xl:grid-cols-4">
            {FOOTER_DISCOVERY_GROUPS.map((group) => (
              <FooterSection key={group.title} title={group.title}>
                <ul className="lux-footer__list">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="lux-footer__link">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </FooterSection>
            ))}
          </div>
        </div>

        <div className="lux-footer__divider" aria-hidden />

        <div className="lux-footer__bottom">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.legalName} &middot; CIN {SITE_CONFIG.cin}
            <br />
            Registered office: {SITE_CONFIG.streetAddress}, {SITE_CONFIG.city}, {SITE_CONFIG.region} {SITE_CONFIG.postalCode}
          </p>
          <nav aria-label="Legal" className="lux-footer__legal">
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="lux-footer__link">{l.label}</Link>
            ))}
            <button type="button" onClick={openCookieSettings} className="lux-footer__link cursor-pointer">
              Cookie settings
            </button>
          </nav>
          <a href={SITE_CONFIG.url} className="lux-footer__url">www.nexyyra.com</a>
        </div>
      </div>
    </footer>
  );
}
