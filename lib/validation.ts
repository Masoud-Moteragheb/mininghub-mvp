// lib/validation.ts
import { z } from "zod";

const tags = z.array(z.string().trim().min(1).max(40)).max(10);

export const createProjectSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(150),
  summary: z.string().trim().max(5000).nullish(),
  tags: tags.optional(),
});

export const updateProjectSchema = z.object({
  title: z.string().trim().min(3).max(150).optional(),
  summary: z.string().trim().max(5000).nullish(),
  tags: tags.optional(),
});

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .nullish()
    .transform((v) => (v ? v : null));

export const createEventSchema = z
  .object({
    title: z.string().trim().min(3, "Title must be at least 3 characters").max(200),
    description: optionalText(5000),
    date: z.coerce.date({ error: "A valid start date is required" }),
    endDate: z.preprocess(
      (v) => (v === "" || v == null ? null : v),
      z.coerce.date({ error: "End date is invalid" }).nullable()
    ),
    location: optionalText(200),
    country: optionalText(100),
    url: z.preprocess(
      (v) => (typeof v === "string" && v.trim() ? v.trim() : null),
      z
        .url({ protocol: /^https?$/, error: "URL must start with http:// or https://" })
        .max(500)
        .nullable()
    ),
    organizationId: optionalText(50),
  })
  .refine((e) => !e.endDate || e.endDate >= e.date, {
    message: "End date must be after the start date",
    path: ["endDate"],
  });

/** Returns the first validation message, or a generic one. */
export function firstIssue(e: unknown, fallback = "Invalid input") {
  if (e instanceof z.ZodError) return e.issues[0]?.message ?? fallback;
  return fallback;
}
