import Link from "next/link";

const variants = {
  dark: "bg-ink text-white hover:bg-forest-2 [&>i]:bg-lime",
  light: "bg-white text-ink border border-line hover:border-ink/30 [&>i]:bg-ink",
  lime: "bg-lime text-ink hover:brightness-95 [&>i]:bg-ink",
  ghost: "text-white border border-white/20 hover:bg-white/8 [&>i]:bg-lime",
} as const;

export function PillLink({
  href,
  children,
  variant = "dark",
  size = "md",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center whitespace-nowrap gap-2.5 rounded-full font-medium tracking-[-0.01em] transition-all duration-300 hover:-translate-y-px ${
        size === "sm" ? "h-11 px-5 text-sm" : "h-12 px-6 text-[15px]"
      } ${variants[variant]} ${className}`}>
      <i className="w-1.5 h-1.5 rounded-full shrink-0" />
      {children}
    </Link>
  );
}
