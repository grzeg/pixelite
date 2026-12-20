import { notFound } from "next/navigation";

import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/i18n/metadata";
import { client, isSanityConfigured } from "@/sanity/client";
import { POSTS_QUERY } from "@/sanity/queries";
import { CategoryFilter } from "@/components/blog/category-filter";
import { PostCard, type PostCardData } from "@/components/blog/post-card";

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
    ? await client.fetch<PostCardData[]>(POSTS_QUERY, { language: locale }).catch(() => [])
    : [];

  // Filter options come from categories actually used by posts in this locale,
  // so adding a category in Studio is enough — no code change.
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const name of post.categories ?? []) counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  const categories = [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name, dateLocale[locale]));
  const { category } = await searchParams;
  const requested = Array.isArray(category) ? category[0] : category;
  const active = requested && counts.has(requested) ? requested : null;
  const visible = active ? posts.filter((post) => post.categories?.includes(active)) : posts;

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-3xl font-semibold sm:text-4xl">{dict.blog.title}</h1>

      {categories.length > 0 ? (
        <CategoryFilter
          label={dict.blog.filterLabel}
          allLabel={dict.blog.allCategories}
          basePath={`/${locale}/blog`}
          categories={categories}
          totalCount={posts.length}
          active={active}
        />
      ) : null}

      {posts.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border px-6 py-10 text-center text-sm text-muted-foreground">
          {dict.blog.comingSoon}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((post, index) => (
            <PostCard
              key={post._id}
              post={post}
              href={`/${locale}/blog/${post.slug.current}`}
              dateLocale={dateLocale[locale]}
              readLabel={dict.blog.readPost}
              minReadLabel={dict.blog.minRead}
              featured={index === 0}
              featuredLabel={active ? undefined : dict.blog.latest}
            />
          ))}
        </div>
      )}
    </div>
  );
}
