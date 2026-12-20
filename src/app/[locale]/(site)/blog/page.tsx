import { notFound } from "next/navigation";

import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/i18n/metadata";
import { client, isSanityConfigured } from "@/sanity/client";
import { POSTS_QUERY } from "@/sanity/queries";
import { CategoryFilter } from "@/components/blog/category-filter";
import { PostRow, type PostRowData } from "@/components/blog/post-row";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/blog",
    title: dict.meta.blogTitle,
    description: dict.meta.blogDescription,
  });
}

const dateLocale: Record<Locale, string> = { pl: "pl-PL", en: "en-US" };

export default async function BlogPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  const dict = getDictionary(locale);

  const posts = isSanityConfigured
    ? await client.fetch<PostRowData[]>(POSTS_QUERY, { language: locale }).catch(() => [])
    : [];

  // Filter options come from categories actually used by posts in this locale,
  // so adding a category in Studio is enough — no code change.
  const categories = [...new Set(posts.flatMap((post) => post.categories ?? []))].sort((a, b) =>
    a.localeCompare(b, dateLocale[locale]),
  );
  const { category } = await searchParams;
  const requested = Array.isArray(category) ? category[0] : category;
  const active = requested && categories.includes(requested) ? requested : null;
  const visible = active ? posts.filter((post) => post.categories?.includes(active)) : posts;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-medium">{dict.blog.title}</h1>
        <p className="mt-2 text-muted-foreground">{dict.blog.intro}</p>
      </div>

      {categories.length > 0 ? (
        <CategoryFilter
          label={dict.blog.filterLabel}
          allLabel={dict.blog.allCategories}
          basePath={`/${locale}/blog`}
          categories={categories}
          active={active}
        />
      ) : null}

      {posts.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border px-6 py-10 text-center text-sm text-muted-foreground">
          {dict.blog.comingSoon}
        </div>
      ) : (
        <div>
          {visible.map((post) => (
            <PostRow
              key={post._id}
              post={post}
              href={`/${locale}/blog/${post.slug.current}`}
              dateLocale={dateLocale[locale]}
              readLabel={dict.blog.readPost}
            />
          ))}
          <div className="border-t-2 border-brand-charcoal" />
        </div>
      )}
    </div>
  );
}
