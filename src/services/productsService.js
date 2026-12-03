import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from "firebase/firestore";

import { db } from "../firebase/config";

const productsRef = collection(db, "products");

export async function getProducts() {
  const resultado = await getDocs(productsRef);

  return resultado.docs.map((documento) => ({
    ...documento.data(),
    id: documento.id,
  }));
}

export async function getProductById(id) {
  const referencia = doc(productsRef, id);
  const resultado = await getDoc(referencia);

  if (!resultado.exists()) {
    return null;
  }

  return {
    ...resultado.data(),
    id: resultado.id,
  };
}

export async function createProduct(productData) {
  const nuevoDocumento = await addDoc(productsRef, productData);

  return nuevoDocumento.id;
}

export async function updateProduct(id, productData) {
  const referencia = doc(productsRef, id);

  await updateDoc(referencia, productData);
}

export async function deleteProduct(id) {
  const referencia = doc(productsRef, id);

  await deleteDoc(referencia);
}