import { useEffect, useState } from "react";

const navItems = ["About", "Projects", "Skills", "Contact"];

export default function Nav({ techMode, setTechMode }) {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.toLowerCase());
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 50;
      if (nearBottom) setActiveSection("contact");
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/5 bg-surface/60 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">
        <a href="#home" className="flex items-center gap-2 font-headline text-lg font-bold tracking-tighter text-white">
          <span className="h-2 w-2 rounded-full bg-primary"></span>
          The Fluid Architect
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.toLowerCase();
            return (
              <a
                className={`font-headline text-sm tracking-tight transition-colors ${
                  isActive ? "text-primary" : "text-neutral-400 hover:text-primary"
                }`}
                href={`#${item.toLowerCase()}`}
                key={item}
              >
                {item}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden font-label text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500 sm:block">
            Tech Mode
          </span>
          <button
            aria-label="Toggle tech mode"
            aria-pressed={techMode}
            className="relative inline-flex h-6 w-11 items-center rounded-full bg-white/10 transition-all hover:bg-white/20"
            onClick={() => setTechMode((value) => !value)}
            type="button"
          >
            <span
              className={`inline-block h-4 w-4 rounded-full transition-transform ${
                techMode
                  ? "translate-x-6 bg-tertiary shadow-[0_0_10px_rgba(188,255,95,0.5)]"
                  : "translate-x-1 bg-primary shadow-[0_0_10px_rgba(161,250,255,0.5)]"
              }`}
            ></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
