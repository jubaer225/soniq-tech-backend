import express from "express";

import productRoutes from "./modules/products/products.routes.js"

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "hello world of the eccommarce"
  })
})

app.use("/api/products", productRoutes)

export default app;