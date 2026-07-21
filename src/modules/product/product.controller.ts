import { Request, Response } from "express";
import { createProduct, listProducts } from "./product.service";

export function createProductController(req: Request, res: Response) {
  const { name, price, stock } = req.body;

  const product = createProduct(name, price, stock);

  return res.status(201).json(product);
}

export function listProductsController(req: Request, res: Response) {
  const products = listProducts();

  return res.status(200).json(products);
}
