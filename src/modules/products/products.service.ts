import type { HydratedDocument } from "mongoose";
import type { IProduct } from "./products.types.js";
import { Product } from "./products.model.js";
import {
  createProductType,
  updateProductType,
  filterProductType,
} from "./products.validation.js";

export const CreateProduct = async (
  data: createProductType,
): Promise<HydratedDocument<IProduct>> => {
  const product = await Product.create(data);
  return product;
};

const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const GetAllProduct = async (query: filterProductType) => {
  const {
    search,
    category,
    brand,
    minPrice,
    maxPrice,
    sort,
    status,
    limit,
    page,
  } = query;

  const filter: Record<string, unknown> = {};

  if (search) {
    const safeSearch = escapeRegex(search);
    filter.$or = [
      { name: { $regex: safeSearch, $options: "i" } },
      { description: { $regex: safeSearch, $options: "i" } },
      { brand: { $regex: safeSearch, $options: "i" } },
    ];
  }

  if (category) {
    filter.category = category;
  }

  if (brand) {
    filter.brand = brand;
  }

  if (status) {
    filter.status = status;
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    const priceFilter: Record<string, number> = {};
    if (minPrice !== undefined) priceFilter.$gte = minPrice;
    if (maxPrice !== undefined) priceFilter.$lte = maxPrice;
    filter.price = priceFilter;
  }

  const sortField = sort.startsWith("-") ? sort.slice(1) : sort;
  const sortDirection = sort.startsWith("-") ? -1 : 1;
  const skip = (page - 1) * limit;

  const [products, total] = await Promise.all([
    Product.find(filter)
      .sort({ [sortField]: sortDirection })
      .skip(skip)
      .limit(limit)
      .lean(),
    Product.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(total / limit);

  return {
    products,
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
};

export const GetSingleProduct = async (id: string) => {
  const product = await Product.findById(id);
  return product;
};

export const UpdateProduct = async (id: string, data: updateProductType) => {
  const product = await Product.findByIdAndUpdate(id, data);
  return product;
};

export const DeleteProduct = async (id: string) => {
  const product = await Product.findByIdAndDelete(id);
  return product;
};
