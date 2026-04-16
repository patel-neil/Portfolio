export default function Hero({ techMode }) {
  return (
    <section className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-20 pt-28 md:px-12" id="home">
      <div className="max-w-5xl">
        <div className="glass-card mb-6 inline-block rounded-full border border-primary/20 px-4 py-1.5 font-label text-xs font-bold uppercase tracking-widest text-primary">
          Available for high-scale architecture
        </div>
        <h1 className="mb-8 font-headline text-6xl font-extrabold leading-[0.92] tracking-tight text-white sm:text-7xl md:text-[112px]">
          Java + React <br />
          <span className="hero-title-accent inline-block bg-clip-text pr-3 text-transparent">
            Developer
          </span>
          {/* <span className="text-primary">.</span> */}
        </h1>

        {techMode ? (
          <p className="max-w-3xl border-l-4 border-tertiary pl-6 font-mono text-xl leading-relaxed text-muted md:text-3xl">
            Full-stack engineer specializing in <span className="text-tertiary">distributed systems</span>. Architecting{" "}
            <span className="text-tertiary">Spring Boot microservices</span> with reactive{" "}
            <span className="text-tertiary">TypeScript</span> ecosystems.
          </p>
        ) : (
          <p className="max-w-3xl text-2xl font-light leading-relaxed text-muted md:text-4xl">
            I build digital tools that are <span className="border-b-2 border-primary/20 text-primary">effortless to use</span>{" "}
            and <span className="border-b-2 border-primary/20 text-primary">unbreakable</span>. Engineering simplicity from
            complexity.
          </p>
        )}

        <div className="mt-12 flex flex-wrap gap-4">
          <a
            className="rounded-full bg-primary px-8 py-4 font-bold text-[#004346] transition-all hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(161,250,255,0.35)]"
            href="#projects"
          >
            Explore Ecosystem
          </a>
          <a className="glass-card rounded-full px-8 py-4 font-bold transition-all hover:bg-white/10" href="#contact">
            Direct Message
          </a>
        </div>
      </div>
    </section>
  );
}
