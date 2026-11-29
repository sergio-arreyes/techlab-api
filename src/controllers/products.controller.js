import * as productsService from '../services/products.service.js';

export const getAllProducts = async (req, res) => {
  try {
    const products = await productsService.getAllProducts();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los productos' });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productsService.getProductById(id);

    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: 'Error al buscar el producto' });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { title, price, category } = req.body;

    if (!title || price === undefined || !category) {
      return res.status(400).json({
        error: 'Faltan datos obligatorios (title, price, category)'
      });
    }

    if (isNaN(Number(price)) || Number(price) < 0) {
      return res.status(400).json({ error: 'El precio debe ser un número válido' });
    }

    const created = await productsService.createProduct(req.body);
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el producto' });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await productsService.updateProduct(id, req.body);

    if (!updated) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el producto' });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await productsService.deleteProduct(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.status(200).json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el producto' });
  }
};