import express from "express";

import productRoutes from "./modules/products/products.routes.js";
import { errorHandler } from "./middlewares/error.middlewares.js";
import { notFound } from "./middlewares/notFound.middlewares.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "hello world of the eccommarce",
  });
});

app.use("/api/products", productRoutes);

app.use(notFound);

app.use(errorHandler);

export default app;
