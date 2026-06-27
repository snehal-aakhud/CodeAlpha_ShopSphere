import api from "./api";

export const addToCart = async (data) => {
  const response = await api.post("/cart", data);
  return response.data;
};

export const getCart = async (email) => {
  const response = await api.get(`/cart/${email}`);
  return response.data;
};

export const removeCartItem = async (id) => {
  const response = await api.delete(`/cart/${id}`);
  return response.data;
};