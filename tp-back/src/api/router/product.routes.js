import { Router } from "express";

const router = Router();

import { createProduct, removeProduct, getAllProducts, getProductById, updateProduct } from "../controllers/product.controllers.js";
import { validateId } from "../middlewares/middlewares.js";

// GET -> Traer todos los productos
router.get("/", getAllProducts);


// Get product by id -> Consultar producto por su id
router.get("/:id", validateId, getProductById);


// POST -> Crear un nuevo producto
router.post("/", createProduct);

// TO DO, Optimizacion II -> actualizar solo los campos que hayan cambiado
// UPDATE -> Actualizar un producto por su id
router.put("/", updateProduct);


// DELETE -> Eliminar un producto por su id
router.delete("/:id", validateId, removeProduct);


// Exportamos todas las rutas
export default router;