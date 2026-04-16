import { capabilityGroups } from "../data/portfolio.js";
import CapabilityBar from "./CapabilityBar.jsx";

export default function Capabilities() {
  return (
    <section className="bg-surface-soft/70 px-6 py-28 md:px-12" id="skills">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16">
          <h2 className="mb-4 font-headline text-5xl font-bold">Capabilities</h2>
          <p className="font-label text-xs font-bold uppercase tracking-[0.4em] text-primary">Standard of Excellence</p>
        </div>
        <div className="grid gap-14 lg:grid-cols-3">
          {capabilityGroups.map((group) => {
            const textColor =
              group.color === "tertiary" ? "text-tertiary" : group.color === "secondary" ? "text-secondary" : "text-primary";

            return (
              <div className="space-y-10" key={group.title}>
                <div className="flex items-center gap-5">
                  <div className="glass-card flex h-14 w-14 items-center justify-center rounded-lg">
                    <span className={`material-symbols-outlined text-3xl ${textColor}`}>{group.icon}</span>
                  </div>
                  <h3 className="font-headline text-2xl font-bold">{group.title}</h3>
                </div>
                <div className="space-y-8">
                  {group.skills.map((skill) => (
                    <CapabilityBar color={group.color} key={skill[0]} skill={skill} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
