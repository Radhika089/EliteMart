import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3635",
  withCredentials: true,
});

export const IMAGE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3635";

export default API;
