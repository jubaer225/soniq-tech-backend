import type { HydratedDocument } from "mongoose";
import type { IProduct } from "./products.types.js";
import { Product } from "./products.model.js";
import { createProductType, updateProductType } from "./products.validation.js";

export const CreateProduct = async(data: createProductType):Promise<HydratedDocument<IProduct>> => {
  const product = await Product.create(data);
  return product;
}

export const GetAllProduct = async() => {
  const products = await Product.find();
  return products;
}

export const GetSingleProduct = async(id: string) => {
  const product = await Product.findById(id);
  return product;
}

export const UpdateProduct = async(id: string, data: updateProductType) => {
  const product = await Product.findByIdAndUpdate(id, data);
  return product;
}

export const DeleteProduct = async(id: string) => {
  const product = await Product.findByIdAndDelete(id);
  return product;
}