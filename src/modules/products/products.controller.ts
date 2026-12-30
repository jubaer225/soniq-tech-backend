import { Request, Response } from "express";
import { Types } from "mongoose";
import { createProductSchema, updateProductSchema, filterProductSchema } from "./products.validation.js";
import { CreateProduct, GetAllProduct, GetSingleProduct, UpdateProduct, DeleteProduct } from "./products.service.js";


export const createProduuctController = async(req: Request, res: Response):Promise<void> => {
  const validateData = createProductSchema.parse(req.body);

  const product = await CreateProduct(validateData);

  if (!product) {
    throw new Error("Product not found")
  }

  res.status(201).json({
    success: true,
    message: "Product Created Successfully",
    data: product,
  })
}

export const getSingleProductController = async(req: Request, res: Response):Promise<void> => {
  const {id} = req.params;

  if (typeof id !== "string" || !Types.ObjectId.isValid(id)) {
    throw new Error("letter i will have globall error handler i will throw the error to my global error handeler")
  }

  const product = await GetSingleProduct(id);

  if (!product) {
    throw new Error("Product is not found")
  }

  res.status(200).json({
    success: true,
    message: "Featching Single product successfull",
    data: product,
  })
}

export const getAllProductController = async(req: Request, res: Response):Promise<void> => {
  const query = filterProductSchema.parse(req.query)
  const result = await GetAllProduct(query);
  
  if (!result) {
    throw new Error("Products is not found")
  }

  res.status(200).json({
    success: true,
    message: "Featching all Products Successfull",
    data: result.products,
    pagination: result.pagination,
  })
}

export const updateProductController = async(req: Request, res: Response):Promise<void> => {
  const {id} = req.params;

  if(typeof id !== "string" || !Types.ObjectId.isValid(id)) {
    throw new Error("letter i will have globall error handler i will throw the error to my global error handeler")
  }

  const validateData = updateProductSchema.parse(req.body)

  const product = await UpdateProduct(id, validateData);

  if (!product) {
    throw new Error("product is not found")
  }

  res.status(200).json({
    success: true,
    message: "Product updated successfully",
    data: product,
  })
}

export const deleteProductController = async(req: Request, res: Response):Promise<void> => {
  const {id} = req.params;

  if (typeof id !== "string" || !Types.ObjectId.isValid(id)) {
    throw new Error("letter i will have globall error handler i will throw the error to my global error handeler")
  }

  await DeleteProduct(id);

  res.status(200).json({
    success: true,
    message: "Product deleted successfully",
  })
}