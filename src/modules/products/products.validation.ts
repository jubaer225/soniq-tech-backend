import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().min(10),
  slug: z.string().trim().lowercase().min(2).max(100),
  price: z.number().min(0),
  compareAtPrice: z.number().min(0).optional(),
  category: z.string().trim().min(2).max(100),
  brand: z.string().trim().min(2).max(100).optional(),
  sku: z.string().trim().min(2).max(100).uppercase(),
  images: z.array(
    z.object({ url: z.string().trim(), publicId: z.string().trim() }),
  ),
  status: z.enum(["draft", "active", "archive"]).default("draft"),
  stock: z.number().int().min(0).default(0),
});

export const updateProductSchema = createProductSchema.partial();

export type createProductType = z.infer<typeof createProductSchema>

export type updateProductType = z.infer<typeof updateProductSchema>
