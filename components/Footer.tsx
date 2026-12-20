"use client";

import { useState } from "react";
import {
  ExternalLink,
  Link as LinkIcon,
  Video,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from "lucide-react";

const footerLinks = {
  Platform: [
    { name: "TotO-L Omni-Channel", href: "https://toto.beevoralabs.com" },
    { name: "MBUTI", href: "https://mbuti.beevoralabs.com" },
    { name: "Orbit-Trace CRM", href: "#products" },
    { name: "Global Edge Network", href: "#features" },
    { name: "REST & GraphQL APIs", href: "#features" },
  ],
  Services: [
    { name: "AI Research & RAG", href: "/#ai-research" },
    { name: "AI Software Development", href: "/#ai-development" },
    { name: "Integration & Automation", href: "/#services" },
    { name: "Discuss a Project", href: "mailto:hello@beevora.com" },
  ],
  Company: [
    { name: "About Beevora", href: "#about" },
    { name: "Engineering Team", href: "#about" },
    { name: "Careers", href: "#" },
    { name: "Contact Us", href: "#contact" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms-of-service" },
    { name: "Data Deletion", href: "/data-deletion" },
    { name: "Security Whitepaper", href: "#" },
  ],
};

const socialLinks = [
  { name: "LinkedIn", icon: LinkIcon, href: "https://linkedin.com" },
  { name: "Website", icon: ExternalLink, href: "https://beevora.com" },
  { name: "YouTube", icon: Video, href: "https://youtube.com" },
];

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer id="contact" className="relative border-t border-card-border bg-card-bg/40 backdrop-blur-xl">
      <div className="site-container py-12 lg:py-16">

        {/* Main Grid */}
        <div className="grid gap-10 lg:grid-cols-12 mb-10">

          {/* Brand & Socials (Span 4) */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="inline-flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-orange-500 dark:from-yellow-300 dark:via-yellow-400 dark:to-amber-500 p-[1.5px] shadow-sm dark:shadow-[0_0_20px_rgba(250,204,21,0.4)]">
                <div className="w-full h-full bg-[#090704] dark:bg-[#080703] rounded-[10px] flex items-center justify-center">
                  <img
                    src="/logo.png"
                    alt="Beevora Labs"
                    className="w-7 h-7 object-contain"
                  />
                </div>
              </div>
              <span className="text-xl font-display font-bold tracking-tight text-foreground">
                Beevora<span className="text-amber-700 dark:text-yellow-400">Labs</span>
              </span>
            </a>

            <p className="text-foreground/75 text-sm max-w-xs leading-relaxed">
              SaaS platforms, applied AI research, and custom software development.
              We connect AI with your knowledge, workflows, and business systems.
            </p>

            {/* Socials */}
            <div className="flex gap-2.5 pt-1">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-card-bg border border-card-border flex items-center justify-center text-foreground/70 hover:text-amber-500 dark:hover:text-yellow-300 hover:border-amber-500/40 dark:hover:border-yellow-400/40 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns (Span 8) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="space-y-4">
                <h4 className="text-xs font-sans font-bold uppercase tracking-wider text-foreground">
                  {category}
                </h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-sm text-foreground/70 hover:text-amber-500 dark:hover:text-yellow-300 transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Legal Entity & Contact Strip */}
        <div className="rounded-2xl border border-card-border bg-card-bg/60 p-5 sm:p-6 mb-6 grid gap-6 lg:grid-cols-12 items-start">
          {/* Operator & Address */}
          <div className="lg:col-span-5 space-y-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 dark:border-yellow-400/30 bg-amber-500/10 dark:bg-yellow-400/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-700 dark:text-yellow-300">
                CV. Tensei Flow
              </span>
              <span className="text-xs text-foreground/55">Registered Operator</span>
            </div>
            <p className="text-xs text-foreground/70 leading-relaxed">
              BeeVora Labs and its products{" "}
              <a
                href="https://toto.beevoralabs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground font-medium underline decoration-amber-500/50 underline-offset-2 hover:text-amber-500 dark:hover:text-yellow-300"
              >
                TotO
              </a>{" "}
              and{" "}
              <a
                href="https://mbuti.beevoralabs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground font-medium underline decoration-amber-500/50 underline-offset-2 hover:text-amber-500 dark:hover:text-yellow-300"
              >
                MBUTI
              </a>{" "}
              are operated by <strong className="text-foreground">CV. Tensei Flow</strong>.
            </p>
            <div className="flex items-start gap-2 text-xs text-foreground/65 pt-0.5">
              <MapPin className="w-3.5 h-3.5 text-amber-700 dark:text-yellow-400 shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                BTN Graha Poasia Mas Blok A, Kel. Anduonohu, Kec. Poasia, Kota Kendari, Sulawesi Tenggara 93231
              </span>
            </div>
          </div>

          {/* Email */}
          <div className="lg:col-span-4 lg:border-l lg:border-card-border lg:pl-6 space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-foreground/50">
              Email
            </p>
            <div className="space-y-2 text-sm">
              <a
                href="mailto:admin@beevoralabs.com"
                className="flex items-center gap-2.5 text-foreground/90 hover:text-amber-500 dark:hover:text-yellow-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-amber-700 dark:text-yellow-400 shrink-0" />
                <span className="font-medium">admin@beevoralabs.com</span>
              </a>
              <a
                href="mailto:lowhanfish@gmail.com"
                className="flex items-center gap-2.5 text-foreground/60 hover:text-amber-500 dark:hover:text-yellow-300 transition-colors text-xs"
              >
                <Mail className="w-3.5 h-3.5 text-foreground/45 shrink-0" />
                <span>lowhanfish@gmail.com</span>
                <span className="rounded bg-foreground/5 border border-card-border px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-foreground/55">
                  Support
                </span>
              </a>
            </div>
          </div>

          {/* Phone */}
          <div className="lg:col-span-3 lg:border-l lg:border-card-border lg:pl-6 space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-foreground/50">
              Phone
            </p>
            <div className="space-y-2 text-sm">
              <a
                href="tel:+6282114737897"
                className="flex items-center gap-2.5 text-foreground/90 hover:text-amber-500 dark:hover:text-yellow-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-700 dark:text-yellow-400 shrink-0" />
                <span className="font-medium whitespace-nowrap">+62 821-1473-7897</span>
              </a>
              <a
                href="tel:+6282291662895"
                className="flex items-center gap-2.5 text-foreground/60 hover:text-amber-500 dark:hover:text-yellow-300 transition-colors text-xs"
              >
                <Phone className="w-3.5 h-3.5 text-foreground/45 shrink-0" />
                <span className="whitespace-nowrap">+62 822-9166-2895</span>
                <span className="rounded bg-foreground/5 border border-card-border px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-foreground/55">
                  Support
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Newsletter Box */}
        <div className="p-5 sm:p-6 rounded-2xl bg-card-bg border border-card-border mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-base font-bold text-foreground flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-amber-700 dark:text-yellow-400" />
              Subscribe to Beevora Tech Radar
            </h4>
            <p className="text-sm text-foreground/60">
              Receive periodic engineering breakdowns, architecture whitepapers, and product updates.
            </p>
          </div>

          {subscribed ? (
            <div className="flex items-center gap-2 text-sm font-sans text-amber-700 dark:text-yellow-300 bg-amber-500/10 dark:bg-yellow-400/15 px-4 py-2.5 rounded-xl border border-amber-500/25 dark:border-yellow-400/30">
              <CheckCircle2 className="w-4 h-4" />
              <span>Subscribed successfully! Welcome to the ecosystem.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                required
                placeholder="Enter your work email"
                className="px-4 py-2.5 rounded-xl bg-card-bg border border-card-border text-sm text-foreground placeholder:text-foreground/60 focus:outline-none focus:border-amber-500 dark:focus:border-yellow-400 w-full sm:w-72"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl btn-cyber-primary text-sm font-bold shrink-0 flex items-center gap-1.5"
              >
                <span>Join</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* Bottom Bar with Status Ping */}
        <div className="pt-8 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-sans text-foreground/60">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 dark:bg-yellow-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500 dark:bg-yellow-400"></span>
            </span>
            <span>All Systems Operational (99.9% Uptime)</span>
          </div>

          <p>© {new Date().getFullYear()} CV. Tensei Flow (BeeVora Labs). All rights reserved.</p>

          <div className="flex items-center gap-4">
            <a href="/privacy-policy" className="hover:text-amber-500 dark:hover:text-yellow-300 transition-colors">Privacy</a>
            <a href="/terms-of-service" className="hover:text-amber-500 dark:hover:text-yellow-300 transition-colors">Terms</a>
            <a href="/data-deletion" className="hover:text-amber-500 dark:hover:text-yellow-300 transition-colors">Data Deletion</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
