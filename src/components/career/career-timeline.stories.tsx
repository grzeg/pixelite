import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";

import {
  getCertifications,
  getEcosystem,
  getEducation,
  getLanguages,
  getPersonalProjects,
} from "@/content/career";

import { getTimeline } from "@/content/timeline";

import { CareerTimeline } from "./career-timeline";

const meta = {
  component: CareerTimeline,
  tags: ["ai-generated"],
  args: {
    stages: getTimeline("en"),
    initiativesLabel: "Internal initiatives",
    personalProjects: getPersonalProjects("en"),
    personalProjectsLabel: "Personal projects",
    education: getEducation("en"),
    educationLabel: "Education",
    languages: getLanguages("en"),
    languagesLabel: "Languages",
    certifications: getCertifications("en"),
    certificationsLabel: "Certifications",
    ecosystem: getEcosystem(),
    ecosystemLabel: "Working environment",
  },
} satisfies Meta<typeof CareerTimeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Senior Frontend Developer" })).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Junior Web Developer" })).toBeVisible();
    await expect(canvas.getByRole("heading", { name: "Personal projects" })).toBeVisible();
    await expect(canvas.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/grzeg/bella-maka",
    );
  },
};
