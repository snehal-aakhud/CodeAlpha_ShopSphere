import axios from "axios";

const api = axios.create({
  baseURL: "https://shopsphere-backend-3-mpsa.onrender.com/api",
});

export default api;