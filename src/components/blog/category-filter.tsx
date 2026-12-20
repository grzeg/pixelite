import Link from "next/link";

import { cn } from "cn";

type CategoryFilterProps = {
  label: string;
  allLabel: string;
  basePath: string;
  categories: { name: string; count: number }[];
  totalCount: number;
  active: string | null;
};

function chipClass(isActive: boolean) {
  return cn(
    "inline-flex min-h-9 items-center rounded-full border-2 px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    isActive
      ? "border-primary bg-primary text-primary-foreground"
      : "border-brand-charcoal/25 text-brand-charcoal hover:border-primary hover:text-primary",
  );
}

// Plain links (?category=…): works without JS, URL is shareable, server filters.
export function CategoryFilter({
  label,
  allLabel,
  basePath,
  categories,
  totalCount,
  active,
}: CategoryFilterProps) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2">
        <li>
          <Link
            href={basePath}
            aria-current={active === null ? "page" : undefined}
            className={chipClass(active === null)}
          >
            {allLabel}
            <span className="ml-2 tabular-nums opacity-70">{totalCount}</span>
          </Link>
        </li>
        {categories.map(({ name, count }) => (
          <li key={name}>
            <Link
              href={`${basePath}?category=${encodeURIComponent(name)}`}
              aria-current={active === name ? "page" : undefined}
              className={chipClass(active === name)}
            >
              {name}
              <span className="ml-2 tabular-nums opacity-70">{count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
