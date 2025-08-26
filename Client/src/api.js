import axios from "axios";
const apis = import.meta.env.VITE_API;

export const api = axios.create({
  baseURL: `${apis}/auth`,
  withCredentials: true,
});

export const apiProduct = axios.create({
  baseURL: `${apis}/product`,
  withCredentials: true,
});

export const apiCart = axios.create({
  baseURL: `${apis}/cart`,
  withCredentials: true,
});
