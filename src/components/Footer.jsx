import { useState } from "react";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/patel-neil",
    icon: "code",
    hint: "Projects and source",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/neil-patel-097274258/",
    icon: "work",
    hint: "Professional profile",
  },
  {
    label: "E-Mail",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=neilpatel400271@gmail.com",
    icon: "alternate_email",
    hint: "Start a conversation",
  },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const email = "neilpatel400271@gmail.com";
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.open(gmailComposeUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black/60 px-6 py-16 backdrop-blur-xl md:px-12" id="contact">
      <div className="footer-grid-line" aria-hidden="true"></div>
      <div className="footer-glow footer-glow-primary" aria-hidden="true"></div>
      <div className="footer-glow footer-glow-lime" aria-hidden="true"></div>

      <div className="footer-shell mx-auto max-w-7xl">
        <div className="relative z-10 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <div className="mb-6 inline-flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/10 px-4 py-2 font-label text-[10px] font-bold uppercase tracking-[0.24em] text-primary">
              <span className="footer-status-dot"></span>
              Open to full-stack opportunities
            </div>

            <h2 className="max-w-3xl font-headline text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
              Have an idea worth shipping?
            </h2>
            <p className="mt-5 max-w-2xl font-body text-base leading-7 text-muted md:text-lg">
              Send the brief, the messy notes, or just a hello. I will bring React, Java, and a calm debugging pulse.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="footer-primary-action inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-bold text-[#004346] transition-all"
                href={gmailComposeUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-[20px]">send</span>
                Start a Project
              </a>
              <button
                className="footer-copy-button inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-5 py-3 font-bold text-white transition-all"
                onClick={handleCopyEmail}
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">{copied ? "done" : "content_copy"}</span>
                {copied ? "Copied Email" : "Copy Email"}
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {socialLinks.map((link) => (
              <a
                className="footer-link-card group rounded-lg border border-white/10 bg-white/[0.035] p-4 transition-all"
                href={link.href}
                key={link.label}
                rel="noopener noreferrer"
                target={link.href.startsWith("http") ? "_blank" : undefined}
              >
                <span className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-3">
                    <span className="footer-icon-box material-symbols-outlined text-[20px]">{link.icon}</span>
                    <span>
                      <span className="block font-headline text-sm font-bold text-white">{link.label}</span>
                      <span className="mt-1 block font-body text-xs text-neutral-500">{link.hint}</span>
                    </span>
                  </span>
                  <span className="material-symbols-outlined text-[18px] text-neutral-600 transition-all group-hover:translate-x-1 group-hover:text-primary">
                    arrow_forward
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 font-body text-xs text-neutral-500 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 font-headline text-base font-bold text-white">
            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_16px_rgba(161,250,255,0.85)]"></span>
            The Fluid Architect
          </div>
          <div className="uppercase tracking-[0.24em]">&copy; 2026 Precision Engineered Portfolio.</div>
        </div>
      </div>
    </footer>
  );
}
