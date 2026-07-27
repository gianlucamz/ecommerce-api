import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(1, "O nome do produto é obrigatório"),
  price: z.number().positive("O preço deve ser maior que zero"),
  stock: z.number().nonnegative("O estoque não pode ser negativo"),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
