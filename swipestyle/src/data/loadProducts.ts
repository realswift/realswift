import type { Product } from "../types";
import productsJson from "./products.json";

// Local, file-based product source generated from data/products.csv
// (see scripts/generate-products.mjs). Swap this function's body for a
// fetch() against a real retailer feed (e.g. Bol.com Open API) once you
// have API credentials — the rest of the app only depends on this
// function's return shape (Product[]), so nothing else needs to change.
export async function getProducts(): Promise<Product[]> {
  return productsJson as Product[];
}
