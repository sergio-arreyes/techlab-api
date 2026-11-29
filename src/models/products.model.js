import { db } from '../data/data.js';
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc
} from 'firebase/firestore';

const productsCollection = collection(db, 'products');

export async function getAllProducts() {
  const querySnapshot = await getDocs(productsCollection);
  const products = [];
  querySnapshot.forEach((document) => {
    products.push({ id: document.id, ...document.data() });
  });
  return products;
}

export async function getProductById(id) {
  const productDoc = await getDoc(doc(productsCollection, id));
  if (!productDoc.exists()) {
    return null;
  }
  return { id: productDoc.id, ...productDoc.data() };
}

export async function saveProduct(product) {
  const docRef = await addDoc(productsCollection, product);
  return { id: docRef.id, ...product };
}

export async function updateProduct(id, updatedData) {
  const productRef = doc(productsCollection, id);
  const productDoc = await getDoc(productRef);

  if (!productDoc.exists()) {
    return null;
  }

  await updateDoc(productRef, updatedData);
  return { id, ...productDoc.data(), ...updatedData };
}

export async function deleteProduct(id) {
  const productRef = doc(productsCollection, id);
  const productDoc = await getDoc(productRef);

  if (!productDoc.exists()) {
    return false;
  }

  await deleteDoc(productRef);
  return true;
}