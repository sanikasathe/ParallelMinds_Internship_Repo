import { z } from "zod";

export const addCartSchema = z.object({
  productId: z.coerce.number().int().positive("Product ID must be valid"),
  quantity: z.coerce.number().int().positive("Quantity must be greater than 0")
});

export const updateCartSchema = z.object({
  quantity: z.coerce.number().int().positive("Quantity must be greater than 0")
});