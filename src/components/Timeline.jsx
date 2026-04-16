import { jobs } from "../data/portfolio.js";

export default function Timeline({ techMode }) {
  return (
    <section className="mx-auto max-w-5xl px-6 py-28 md:px-12">
      <h2 className="mb-20 text-center font-headline text-5xl font-bold">Trajectory</h2>
      <div className="relative space-y-20 before:absolute before:left-0 before:top-0 before:h-full before:w-px before:bg-white/10 md:before:left-1/2">
        {jobs.map((job) => (
          <div className="relative gap-20 md:grid md:grid-cols-2" key={job.title}>
            <div className={`pb-4 ${job.flip ? "md:order-2" : "md:text-right"}`}>
              <span
                className={`font-label text-sm font-bold uppercase tracking-[0.3em] ${
                  job.active ? "text-primary" : "text-neutral-500"
                }`}
              >
                {job.years}
              </span>
            </div>
            <div className={`relative pl-10 md:pl-0 ${job.flip ? "md:order-1 md:text-right" : ""}`}>
              <div
                className={`absolute top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-surface ${
                  job.flip ? "left-[-5px] md:left-auto md:right-[-5px]" : "left-[-5px]"
                } ${job.active ? "timeline-pulse bg-primary" : "bg-white/20"}`}
              ></div>
              <h3 className="mb-5 font-headline text-2xl font-bold md:text-3xl">{job.title}</h3>
              {techMode ? (
                <p className="glass-card rounded-lg p-5 font-mono text-sm leading-relaxed text-muted">{job.tech}</p>
              ) : (
                <p className="text-lg leading-relaxed text-muted">{job.eli5}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
