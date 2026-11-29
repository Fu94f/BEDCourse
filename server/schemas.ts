import { z } from "zod";

export const bookSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  genre: z.string().trim().min(1, "Genre is required"),
  published_year: z
    .number()
    .int("Year must be a whole number")
    .positive("Published year is required")
    .max(new Date().getFullYear(), "Year cannot be in the future"),
  author_id: z.number().int().positive("Choose an author"),
});

export const idParamSchema = z.object({
  id: z.coerce.number().int().positive("ID must be a positive number"),
});