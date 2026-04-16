const colorStyles = {
  primary: { bar: "#a1faff", glow: "rgba(161, 250, 255, 0.35)", text: "text-primary" },
  secondary: { bar: "#e2e0fc", glow: "rgba(226, 224, 252, 0.28)", text: "text-secondary" },
  tertiary: { bar: "#bcff5f", glow: "rgba(188, 255, 95, 0.28)", text: "text-tertiary" },
};

export default function CapabilityBar({ skill, color }) {
  const [label, value] = skill;
  const { bar, glow, text } = colorStyles[color] ?? colorStyles.primary;

  return (
    <div>
      <div className="mb-4 flex justify-between gap-4">
        <span className="text-sm font-bold uppercase tracking-widest">{label}</span>
        <span className={`font-mono text-sm ${text}`}>{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            background: `linear-gradient(90deg, ${bar}, #ffffff)`,
            boxShadow: `0 0 18px ${glow}`,
            width: `${value}%`,
          }}
        ></div>
      </div>
    </div>
  );
}
