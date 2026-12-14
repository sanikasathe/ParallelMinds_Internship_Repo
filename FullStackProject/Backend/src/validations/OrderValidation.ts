import { z } from "zod";

export const addOrderSchema = z.object({
  address: z.object({
    full_name: z.string().trim().min(1, "Full name is required"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    address_line: z.string().trim().min(1, "Address is required"),
    city: z.string().trim().min(1, "City is required"),
    state: z.string().trim().min(1, "State is required"),
    pincode: z.string().min(6, "Pincode must be at least 6 digits")
  }),

  payment_type: z.enum(["COD", "Pay Online"], {
    message: "Invalid payment type"
  }),

  items: z.array(
    z.object({
      product_name: z.string().min(1, "Product name is required"),
      quantity: z.coerce.number().int().positive("Quantity must be greater than 0")
    })
  ).min(1, "At least one order item is required")
});