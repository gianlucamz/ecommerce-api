import express from "express";
import { productRoutes } from "./modules/product/product.routes";

const app = express();

app.use(express.json());
app.use(productRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
