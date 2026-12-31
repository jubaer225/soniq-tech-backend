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

export type createProductType = z.infer<typeof createProductSchema>;

export type updateProductType = z.infer<typeof updateProductSchema>;

export const filterProductSchema = z
  .object({
    search: z.string().trim().optional(),
    category: z.string().trim().optional(),
    brand: z.string().trim().optional(),
    minPrice: z.coerce.number().min(0).optional(),
    maxPrice: z.coerce.number().min(0).optional(),
    sort: z
      .enum(["name", "-name", "price", "-price", "createdAt", "-createdAt"])
      .default("-createdAt"),
    status: z.enum(["draft", "active", "archive"]).default("active"),
    limit: z.coerce.number().int().min(1).default(5),
    page: z.coerce.number().int().min(1).default(1),
  })
  .refine(
    (data) =>
      data.minPrice === undefined ||
      data.maxPrice === undefined ||
      data.minPrice <= data.maxPrice,
    {
      message: "minPrice can not be bigger than maxPrice",
      path: ["minPrice"],
    },
  );

export type filterProductType = z.infer<typeof filterProductSchema>