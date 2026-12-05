import { z } from "zod";

// Create Product Schema
export const createProductSchema = z.object({

    name: z
        .string()
        .trim()
        .min(2, "Product name must be at least 2 characters")
        .max(80, "Product name cannot exceed 80 characters"),

    description: z
        .string()
        .trim()
        .max(500, "Description cannot exceed 500 characters")
        .optional()
        .default(""),

    categoryId: z
        .string()
        .regex(/^[0-9a-fA-F]{24}$/, "Invalid category ID"),

    brand: z
        .string()
        .trim()
        .optional()
        .default(""),

    price: z
        .coerce
        .number()
        .min(0, "Price cannot be negative"),

    quantity: z
        .coerce
        .number()
        .int("Quantity must be an integer")
        .min(0, "Quantity cannot be negative"),

    status: z
        .enum(["active", "inactive"])
        .optional()
        .default("active"),

});


// Update Product Schema
export const updateProductSchema = createProductSchema
    .partial()
    .refine(
        (data) => Object.keys(data).length > 0,
        "At least one field is required to update a product"
    );