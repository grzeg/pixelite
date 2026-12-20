import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";

import { PostCard } from "./post-card";

const meta = {
  component: PostCard,
  tags: ["ai-generated"],
  args: {
    href: "/pl/blog/przykladowy-wpis",
    dateLocale: "pl-PL",
    readLabel: "Czytaj wpis",
    minReadLabel: "min czytania",
    post: {
      _id: "1",
      title: "Jak ograniczyć rozmiar bundle w Next.js",
      slug: { current: "przykladowy-wpis" },
      excerpt: "Krótko o tym, co realnie zmniejszyło JavaScript wysyłany do przeglądarki.",
      publishedAt: "2026-12-01T10:00:00Z",
      categories: ["React", "AI"],
      bodyLength: 4800,
    },
  },
  decorators: [
    (Story) => (
      <div className="max-w-3xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof PostCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: /Czytaj wpis/ })).toHaveAttribute(
      "href",
      "/pl/blog/przykladowy-wpis",
    );
    await expect(canvas.getByText("1 grudnia 2026")).toBeVisible();
    await expect(canvas.getByText("4 min czytania")).toBeVisible();
  },
};

export const Featured: Story = {
  args: { featured: true, featuredLabel: "Najnowszy wpis" },
};

export const WithoutMeta: Story = {
  args: {
    post: {
      _id: "2",
      title: "Wpis bez kategorii",
      slug: { current: "bez-meta" },
    },
  },
};
