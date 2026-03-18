import axios from "axios";

const runtimeBaseUrl = (() => {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }

  if (typeof window !== "undefined") {
    if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") {
      return "http://localhost:5000/api";
    }

    return "/api";
  }

  return "/api";
})();

export const api = axios.create({
  baseURL: runtimeBaseUrl
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("localpulse_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
