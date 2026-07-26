import Link from "next/link";

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-7xl container-px ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-brass-600 dark:text-brass-300">
      <span className="h-1.5 w-1.5 rounded-full bg-volt-500 animate-pulse-dot" />
      {children}
    </span>
  );
}

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
}: {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline-light";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-offset-4";
  const variants: Record<string, string> = {
    primary:
      "bg-brass-500 text-ink shadow-brass hover:bg-brass-400 hover:-translate-y-0.5 active:translate-y-0",
    secondary:
      "bg-volt-500 text-white shadow-volt hover:bg-volt-400 hover:-translate-y-0.5 active:translate-y-0",
    ghost:
      "bg-transparent text-ink border border-ink/15 hover:border-brass-400 hover:text-brass-600 dark:text-paper dark:border-paper/20 dark:hover:text-brass-300",
    "outline-light":
      "bg-white/5 text-white border border-white/25 backdrop-blur hover:bg-white/15 hover:-translate-y-0.5",
  };
  const cls = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : ""}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base text-ink/65 dark:text-paper/65 text-balance">{subtitle}</p>
      )}
    </div>
  );
}
