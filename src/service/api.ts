import axios from "axios";

const API_BASE_URL = "https://fakestoreapi.com";

export const getProducts = async (): Promise<Product[]> => {
  const res = await axios.get(`${API_BASE_URL}/products`);
  return res.data;
};
