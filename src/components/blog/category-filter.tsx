import Link from "next/link";

import { cn } from "cn";

type CategoryFilterProps = {
  label: string;
  allLabel: string;
  basePath: string;
  categories: string[];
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
          </Link>
        </li>
        {categories.map((category) => (
          <li key={category}>
            <Link
              href={`${basePath}?category=${encodeURIComponent(category)}`}
              aria-current={active === category ? "page" : undefined}
              className={chipClass(active === category)}
            >
              {category}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
