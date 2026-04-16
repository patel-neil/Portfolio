import { portraitUrl } from "../data/portfolio";


export default function About({ techMode }) {
  return (
    <section className="bg-white/[0.015] px-6 py-28 md:px-12" id="about">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="glass-card overflow-hidden rounded-lg p-3">
          <img
            alt="Professional portrait of a software developer"
            className="aspect-[4/5] w-full rounded-lg object-cover grayscale transition-all duration-700 hover:grayscale-0"
            src={portraitUrl}
          />
        </div>
        <div>
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-16 bg-primary"></span>
            <h2 className="font-label text-sm font-bold uppercase tracking-[0.4em] text-primary">The Philosophy</h2>
          </div>
          <h3 className="mb-8 font-headline text-4xl font-bold leading-tight md:text-5xl">
            Mastering the flow of data.
          </h3>

          {techMode ? (
            <div className="space-y-6 font-mono text-lg leading-relaxed text-muted">
              <p>
                Deep specialization in the <span className="text-tertiary">JVM ecosystem</span> combined with modern{" "}
                <span className="text-tertiary">Functional React</span>. My methodology focuses on observability, zero-trust
                security, and high-concurrency performance.
              </p>
              <p>
                Main goal is implementing event-driven architectures with Kafka for real-time state
                synchronization.
              </p>
            </div>
          ) : (
            <div className="space-y-6 text-xl leading-relaxed text-muted">
              <p>
                I view software as a living architecture. My goal is to create systems that feel natural, responding to users
                with fluidity while maintaining absolute structural integrity beneath the surface.
              </p>
              <p>
                Whether it's a sleek interface or a massive data pipeline, I focus on the human experience at the end of every
                line of code.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
