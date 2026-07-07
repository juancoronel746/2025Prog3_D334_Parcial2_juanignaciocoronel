import ProductModel from "../models/product.models.js";

// Get all products -> Traer todos los productos
export const getAllProducts = async (req, res) => {
    try {
        const [rows] = await ProductModel.selectAllProducts();
        res.status(200).json({
            payload: rows,
            message: rows.length === 0 ? "No se encontraron productos" : "Productos encontrados",
        });
    } catch (error) {
        console.error("Error obteniendo productos", error.message);
        res.status(500).json({
            message: "Error interno al obtener productos",
        });
    }
};

// Get product by id -> Traer un producto por id
export const getProductById = async (req, res) => {
    try {
        const [rows] = await ProductModel.selectProductById(req.params.id);
        res.status(200).json({
            payload: rows,
            message: rows.length === 0 ? "No se encontro el producto" : "Producto encontrado",
        });
    } catch (error) {
        console.error("Error obteniendo producto por id", error.message);
        res.status(500).json({
            message: "Error interno al obtener producto por id",
        });
    }
};

// Create product -> Crear un nuevo producto
export const createProduct = async (req, res) => {
    try {
        const [rows] = await ProductModel.insertProduct(req.body.imagen, req.body.nombre, req.body.precio, req.body.tipo);
        res.status(201).json({
            payload: rows,
            message: "Producto creado con exito",
        });
    } catch (error) {
        console.error("Error creando producto", error.message);
        res.status(500).json({
            message: "Error interno al crear producto",
        });
    }
};

// Update product -> Actualizar un producto por su id
export const updateProduct = async (req, res) => {
    try {
        const [rows] = await ProductModel.updateProduct(req.body.nombre, req.body.imagen, req.body.tipo, req.body.precio, req.body.activo, req.body.id);
        res.status(200).json({
            payload: rows,
            message: "Producto actualizado con exito",
        });
    } catch (error) {
        console.error("Error actualizando producto", error.message);
        res.status(500).json({
            message: "Error interno al actualizar producto",
        });
    }
};

// Delete product -> Eliminar un producto por su id
export const removeProduct = async (req, res) => {
    try {
        const [rows] = await ProductModel.deleteProduct(req.params.id);
        res.status(200).json({
            payload: rows,
            message: "Producto eliminado con exito",
        });
    } catch (error) {
        console.error("Error eliminando producto", error.message);
        res.status(500).json({
            message: "Error interno al eliminar producto",
        });
    }
};