"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`border-b-[3px] pb-1 text-sm font-medium transition-colors ${
        isActive
          ? "border-[var(--color-primary)] text-[var(--color-secondary)]"
          : "border-transparent text-[var(--color-background)] hover:text-[var(--color-secondary)]"
      } ${className}`}
    >
      {children}
    </Link>
  );
}
