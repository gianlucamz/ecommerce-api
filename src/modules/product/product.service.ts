import { randomUUID } from "crypto";
import { Product } from "../product/product.types";

const products: Product[] = [];

export function createProduct(
  name: string,
  price: number,
  stock: number,
): Product {
  const newProduct: Product = {
    id: randomUUID(),
    name,
    price,
    stock,
  };

  products.push(newProduct);

  return newProduct;
}
export function listProducts(): Product[] {
  return products;
}
