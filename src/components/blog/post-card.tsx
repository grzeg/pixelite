import Image from "next/image";
import Link from "next/link";
import type { SanityImageSource } from "@sanity/image-url";

import { cn } from "cn";
import { urlForImage } from "@/sanity/image";

export type PostCardData = {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  publishedAt?: string;
  categories?: string[];
  bodyLength?: number;
  mainImage?: SanityImageSource & { alt?: string };
};

type PostCardProps = {
  post: PostCardData;
  href: string;
  dateLocale: string;
  readLabel: string;
  minReadLabel: string;
  /** Larger horizontal card for the newest post. */
  featured?: boolean;
  featuredLabel?: string;
};

const WORDS_PER_MINUTE_IN_CHARS = 1200;

export function PostCard({
  post,
  href,
  dateLocale,
  readLabel,
  minReadLabel,
  featured = false,
  featuredLabel,
}: PostCardProps) {
  const minutes = post.bodyLength
    ? Math.max(1, Math.round(post.bodyLength / WORDS_PER_MINUTE_IN_CHARS))
    : null;
  const firstCategory = post.categories?.[0];

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border-2 border-brand-charcoal/15 bg-card transition-colors focus-within:border-primary hover:border-primary",
        featured && "md:col-span-2 md:flex-row-reverse",
      )}
    >
      <div
        className={cn(
          "relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-brand-cream",
          featured && "md:aspect-auto md:w-1/2",
        )}
      >
        {post.mainImage ? (
          <Image
            src={urlForImage(post.mainImage).width(960).height(540).url()}
            alt={post.mainImage.alt ?? ""}
            fill
            sizes={featured ? "(min-width: 768px) 480px, 100vw" : "(min-width: 768px) 440px, 100vw"}
            className="object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex size-full items-center justify-center px-6 text-center text-3xl font-semibold text-brand-orange-strong/40"
          >
            {firstCategory ?? ""}
          </span>
        )}
        {post.categories?.length ? (
          <ul className="absolute top-3 right-3 flex max-w-[calc(100%-1.5rem)] flex-wrap justify-end gap-1.5">
            {post.categories.map((category) => (
              <li
                key={category}
                className="rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary shadow-sm ring-1 ring-foreground/10"
              >
                {category}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        {featured && featuredLabel ? (
          <p className="text-sm font-semibold text-primary">{featuredLabel}</p>
        ) : null}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          {post.publishedAt ? (
            <time dateTime={post.publishedAt} className="font-medium text-foreground tabular-nums">
              {new Date(post.publishedAt).toLocaleDateString(dateLocale, {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          ) : null}
          {minutes ? (
            <span>
              {minutes} {minReadLabel}
            </span>
          ) : null}
        </div>
        <h2
          className={cn(
            "font-semibold text-balance",
            featured ? "text-2xl sm:text-3xl" : "text-xl",
          )}
        >
          {post.title}
        </h2>
        {post.excerpt ? <p className="line-clamp-3 text-muted-foreground">{post.excerpt}</p> : null}
        <Link
          href={href}
          className="mt-auto w-fit pt-2 font-semibold text-primary underline decoration-1 underline-offset-4 group-hover:decoration-2 after:absolute after:inset-0 focus-visible:outline-none"
        >
          {readLabel}
          <span className="sr-only">: {post.title}</span>
        </Link>
      </div>
    </article>
  );
}
