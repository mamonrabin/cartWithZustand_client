"use server";

import { apiBaseUrl } from "../../config/config";

export const getAllProducts = async () => {
  const res = await fetch(`${apiBaseUrl}/products`);
  return res.json();
};


export const getProductById = async (id: number | string) => {
  const res = await fetch(`${apiBaseUrl}/products/${id}`);
  return res.json();
};