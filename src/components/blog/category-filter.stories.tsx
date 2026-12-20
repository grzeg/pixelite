import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";

import { CategoryFilter } from "./category-filter";

const meta = {
  component: CategoryFilter,
  tags: ["ai-generated"],
  args: {
    label: "Kategorie",
    allLabel: "Wszystkie",
    basePath: "/pl/blog",
    categories: [
      { name: "AI", count: 2 },
      { name: "React", count: 3 },
      { name: "Lifestyle", count: 1 },
    ],
    totalCount: 6,
    active: null,
  },
} satisfies Meta<typeof CategoryFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllSelected: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: /Wszystkie/ })).toHaveAttribute(
      "aria-current",
      "page",
    );
  },
};

export const CategorySelected: Story = {
  args: { active: "React" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: /React/ })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(canvas.getByRole("link", { name: /AI/ })).toHaveAttribute(
      "href",
      "/pl/blog?category=AI",
    );
  },
};
