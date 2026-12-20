import Image from "next/image";
import Link from "next/link";
import type { SanityImageSource } from "@sanity/image-url";

import { urlForImage } from "@/sanity/image";

export type PostRowData = {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  publishedAt?: string;
  categories?: string[];
  mainImage?: SanityImageSource & { alt?: string };
};

type PostRowProps = {
  post: PostRowData;
  href: string;
  dateLocale: string;
  readLabel: string;
};

export function PostRow({ post, href, dateLocale, readLabel }: PostRowProps) {
  return (
    <article className="grid gap-x-8 gap-y-3 border-t-2 border-brand-charcoal py-8 sm:grid-cols-[7.5rem_1fr]">
      {post.publishedAt ? (
        <time
          dateTime={post.publishedAt}
          className="text-sm font-medium text-brand-charcoal tabular-nums sm:pt-1"
        >
          {new Date(post.publishedAt).toLocaleDateString(dateLocale, {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </time>
      ) : (
        <span aria-hidden="true" />
      )}
      <div className="flex flex-col gap-3">
        {post.categories?.length ? (
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm font-medium text-primary">
            {post.categories.map((category) => (
              <li key={category}>{category}</li>
            ))}
          </ul>
        ) : null}
        <h2 className="text-xl font-semibold text-balance sm:text-2xl">{post.title}</h2>
        {post.excerpt ? <p className="max-w-prose text-muted-foreground">{post.excerpt}</p> : null}
        {post.mainImage ? (
          <Image
            src={urlForImage(post.mainImage).width(640).height(320).url()}
            alt={post.mainImage.alt ?? ""}
            width={640}
            height={320}
            className="h-auto w-full max-w-md rounded-md object-cover"
          />
        ) : null}
        <Link
          href={href}
          className="w-fit rounded-sm font-semibold text-primary underline decoration-2 underline-offset-4 hover:decoration-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          {readLabel}
          <span className="sr-only">: {post.title}</span>
        </Link>
      </div>
    </article>
  );
}
