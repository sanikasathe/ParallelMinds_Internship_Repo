import { z } from "zod";

export const addCategorySchema = z.object({
  category_name: z.string().trim().min(1, "Category name is required")
});

export const editCategorySchema = z.object({
  category_name: z.string().trim().min(1, "Category name is required")
});