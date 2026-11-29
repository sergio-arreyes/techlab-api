import * as productsModel from '../models/products.model.js';

export const getAllProducts = async () => {
  return await productsModel.getAllProducts();
};

export const getProductById = async (id) => {
  return await productsModel.getProductById(id);
};

export const createProduct = async (productData) => {
  const { title, price, category, description, stock } = productData;

  const newProduct = {
    title,
    price: Number(price),
    category,
    description: description || '',
    stock: stock !== undefined ? Number(stock) : 0
  };

  return await productsModel.saveProduct(newProduct);
};

export const updateProduct = async (id, productData) => {
  const dataToUpdate = { ...productData };
  if (dataToUpdate.price !== undefined) {
    dataToUpdate.price = Number(dataToUpdate.price);
  }
  if (dataToUpdate.stock !== undefined) {
    dataToUpdate.stock = Number(dataToUpdate.stock);
  }
  return await productsModel.updateProduct(id, dataToUpdate);
};

export const deleteProduct = async (id) => {
  return await productsModel.deleteProduct(id);
};