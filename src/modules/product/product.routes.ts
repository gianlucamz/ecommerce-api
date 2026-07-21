import { Router } from "express";
import {
  createProductController,
  listProductsController,
} from "./product.controller";

export const productRoutes = Router();

productRoutes.post("/products", createProductController);
productRoutes.get("/products", listProductsController);
