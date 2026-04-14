import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

const TOKEN_KEY = "catalog_jwt_token";

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  }
};

export const getAuthToken = () => localStorage.getItem(TOKEN_KEY);

export const clearAuthToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

export const hasAuthToken = () => Boolean(getAuthToken());

API.interceptors.request.use((config) => {
  const token = getAuthToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    delete config.headers.Authorization;
  }

  return config;
});

export const loginUser = async (credentials) => {
  const { data } = await API.post("/auth/login", credentials);

  if (data?.token) {
    setAuthToken(data.token);
  }

  return data;
};

export const registerUser = async (payload) => {
  const { data } = await API.post("/auth/register", payload);

  if (data?.token) {
    setAuthToken(data.token);
  }

  return data;
};

export const getCurrentUser = async () => {
  const { data } = await API.get("/auth/me");
  return data;
};

export const forgotPasswordRequest = async (email) => {
  const { data } = await API.post("/auth/forgot-password", { email });
  return data;
};

export const resetPasswordRequest = async (token, password) => {
  const { data } = await API.post(
    `/auth/reset-password/${encodeURIComponent(token)}`,
    { password }
  );

  if (data?.token) {
    setAuthToken(data.token);
  }

  return data;
};

export const logoutUser = () => {
  clearAuthToken();
};

export const fetchProducts = (params) =>
  API.get("/products", { params });

export const createProduct = (data) =>
  API.post("/products", data);

export const deleteProduct = (id) =>
  API.delete(`/products/${id}`);