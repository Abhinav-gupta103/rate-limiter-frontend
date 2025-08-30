import api from "./axiosInstance";

export const getApiKeys = () => api.get("/keys");
export const createApiKey = (data) => api.post("/keys", data);
export const updateApiKey = (id, params) =>
  api.put(`/keys/${id}`, null, { params });
export const deleteApiKey = (id) => api.delete(`/keys/${id}`);
