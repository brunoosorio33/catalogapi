
import { API_CONFIG } from "../data/api.config";
import type { Product } from "../types/product.types";

export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(API_CONFIG.PRODUCTS_URL, { signal });

  if (!response.ok) {
    throw new Error(`Error del servidor (HTTP ${response.status})`);
  }

  const data = await response.json();

const productImages: Record<string, string> = {
  "Kenya Kirinyaga": "/images/cafekenyados.webp",
  "Kenya Highlands": "/images/cafekenyacuatro.webp",
  "Colombia Sierra Light": "/images/cafecolultimo.webp",
  "Colombia El Dorado": "/images/cafecoltres.webp",
  "Sumatra Estate": "/images/cafeindonesiauno.webp",
  "Huila Reserve Dark": "/images/cafecoluno.webp",
  "Quill Sidamo Highland": "/images/cafeimagenuno.webp",
};


  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.products)) {
    return data.products;
  }

  if (Array.isArray(data?.data)) {
    return data.data.map((product: any) => ({
      id: product.id,
      _id: product._id,
      name: product.nombre,
      description: product.descripcion,
      price: product.precio,
      category: product.origen,
      stock: product.stock,
      image: productImages[product.nombre] ?? product.image ?? "",
    }));
  }

  throw new Error("Formato de respuesta inesperado desde la API.");
}
