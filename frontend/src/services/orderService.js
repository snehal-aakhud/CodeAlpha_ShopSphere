import api from "./api";

export const placeOrder =
async (email) => {

  const response =
    await api.post(
      `/orders/place/${email}`
    );

  return response.data;
};