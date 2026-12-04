// Content configuration for Astro collections

// Import necessary modules for defining collections and schemas
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Define the blog collection with a loader and schema
const blog = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/blog",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    author: z.string(),
    tags: z.array(z.string()),
  }),
});

// Export the collections for use in the Astro project
export const collections = {
  blog,
};
