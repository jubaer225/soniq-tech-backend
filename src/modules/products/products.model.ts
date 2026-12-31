import { Schema, model } from "mongoose";
import { ImageType, IProduct } from "./products.types.js";

export const ImageSchema = new Schema<ImageType>(
  {
    url: {
      type: String,
      trim: true,
      required: true,
    },
    publicId: {
      type: String,
      trim: true,
      required: true,
    },
  },
  { _id: false },
);

export const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      trim: true,
      required: true,
    },
    description: {
      type: String,
      trim: true,
      required: true,
    },
    slug: {
      type: String,
      trim: true,
      required: true,
      lowercase: true,
      unique: true,
    },
    price: {
      type: Number,
      min: 0,
      required: true,
    },
    compareAtPrice: {
      type: Number,
      min: 0,
    },
    category: {
      type: String,
      trim: true,
      required: true,
    },
    brand: {
      type: String,
      trim: true,
    },
    sku: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      unique: true,
    },
    images: {
      type: [ImageSchema],
      default: [],
    },
    status: {
      type: String,
      enum: ["draft", "active", "archive"],
      default: "draft",
    },
    stock: {
      type: Number,
      min: 0,
      required: true,
    },
  },
  { timestamps: true },
);

productSchema.index({category: 1});
productSchema.index({brand: 1});
productSchema.index({price: 1});
productSchema.index({createdAt: -1});

productSchema.index({category: 1, price: 1})
productSchema.index({category: 1, createdAt: -1});

export const Product = model<IProduct>("Product", productSchema);