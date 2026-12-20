import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";

import { PostRow } from "./post-row";

const meta = {
  component: PostRow,
  tags: ["ai-generated"],
  args: {
    href: "/pl/blog/przykladowy-wpis",
    dateLocale: "pl-PL",
    readLabel: "Czytaj wpis",
    post: {
      _id: "1",
      title: "Jak ograniczyć rozmiar bundle w Next.js",
      slug: { current: "przykladowy-wpis" },
      excerpt: "Krótko o tym, co realnie zmniejszyło JavaScript wysyłany do przeglądarki.",
      publishedAt: "2026-12-01T10:00:00Z",
      categories: ["React", "AI"],
    },
  },
} satisfies Meta<typeof PostRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: /Czytaj wpis/ })).toHaveAttribute(
      "href",
      "/pl/blog/przykladowy-wpis",
    );
    await expect(canvas.getByText("React")).toBeVisible();
  },
};

export const WithoutMeta: Story = {
  args: {
    post: {
      _id: "2",
      title: "Wpis bez daty i kategorii",
      slug: { current: "bez-meta" },
    },
  },
};
