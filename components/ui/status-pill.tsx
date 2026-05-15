type StatusPillProps = {
  label: string;
  tone?: "primary" | "success" | "muted";
};

export function StatusPill({ label, tone = "muted" }: StatusPillProps) {
  const tones = {
    primary: "border-blue-200 bg-blue-50 text-blue-700",
    success: "border-emerald-200 bg-emerald-50 text-emerald-700",
    muted: "border-slate-200 bg-slate-50 text-slate-600",
  };

  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
      {label}
    </span>
  );
}
