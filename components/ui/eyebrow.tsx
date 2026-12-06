export function Eyebrow({
  label,
  variant = "light",
  className = "",
}: {
  label: string;
  variant?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`relative w-2 h-2 rounded-full border-2 shrink-0 ${
          variant === "dark" ? "border-lime" : "border-ink"
        }`}
      />
      <span
        className={`text-[11px] font-medium uppercase tracking-[0.14em] ${
          variant === "dark" ? "text-white/75" : "text-ink"
        }`}>
        {label}
      </span>
    </div>
  );
}
