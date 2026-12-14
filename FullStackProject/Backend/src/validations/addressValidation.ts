import { z } from "zod";

export const addAddressSchema = z.object({
  full_name: z.string().trim().min(1, "Full name is required"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  address_line: z.string().trim().min(1, "Address is required"),
  city: z.string().trim().min(1, "City is required"),
  state: z.string().trim().min(1, "State is required"),
  pincode: z.string().min(6, "Pincode must be at least 6 digits")
});

export const updateAddressSchema = addAddressSchema;