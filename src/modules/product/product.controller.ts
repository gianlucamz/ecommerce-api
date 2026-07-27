import { Request, Response } from "express";
import { createProduct, listProducts } from "./product.service";
import { createProductSchema } from "./product.schema";

export function createProductController(req: Request, res: Response) {
  const parsedData = createProductSchema.safeParse(req.body);

  if (!parsedData.success) {
    return res.status(400).json({
      message: "Dados inválidos",
      errors: parsedData.error.flatten().fieldErrors,
    });
  }

  const { name, price, stock } = req.body;

  const product = createProduct(name, price, stock);

  return res.status(201).json(product);
}

export function listProductsController(req: Request, res: Response) {
  const products = listProducts();

  return res.status(200).json(products);
}
