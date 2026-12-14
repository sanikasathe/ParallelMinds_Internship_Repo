import { z } from "zod";

export const addProductSchema = z.object({
    product_name: z.string().trim().min(1, "Product name is required"),
    description: z.string().optional(),
    price: z.coerce.number().positive("Price must be greater than 0"),
    image_url: z.string().url("Please enter a valid image URL").optional().or(z.literal("")),
    category_name: z.string().trim().min(1, "Category is required"),
    stock: z.coerce.number().int().min(0, "Stock cannot be negative")
});

export const editProductSchema = addProductSchema;
export const patchProductSchema = addProductSchema.partial().refine(
    (data) => Object.keys(data).length > 0,
    {
        message: "At least one field is required to update"
    }
);