import { Router } from "express";

import { createProduuctController, getAllProductController, getSingleProductController, updateProductController, deleteProductController } from "./products.controller.js";

const router = Router();

router.post("/create", createProduuctController);

router.get("/all", getAllProductController);

router.get("/:id", getSingleProductController);

router.patch("/:id", updateProductController);

router.delete("/:id", deleteProductController);

export default router;
