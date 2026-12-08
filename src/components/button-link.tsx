import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  solid: "bg-forest text-paper hover:bg-forest-bright",
  ghost: "border border-line bg-card text-ink hover:border-forest",
  brass: "bg-brass-soft text-ink hover:bg-[#f3c56e]",
} as const;

export function ButtonLink({
  href,
  children,
  variant = "solid",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
  className?: string;
}) {
  const classNames = `inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition-colors ${styles[variant]} ${className}`;

  if (href.startsWith("http")) {
    return (
      <a href={href} className={classNames} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classNames}>
      {children}
    </Link>
  );
}
