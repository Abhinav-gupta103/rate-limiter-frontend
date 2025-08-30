import api from "./axiosInstance";

export const getUsageStats = (apiKeyId, hours = 1) =>
  api.get(`/usage/${apiKeyId}?hours=${hours}`);
export const getViolations = (limit = 10) =>
  api.get(`/violations?limit=${limit}`);
export const getViolationsByAppName = (limit = 10, appName) =>
  api.get(
    `/violations/by-app?limit=${limit}&appName=${encodeURIComponent(appName)}`
  );
export const getHealthStats = () => api.get("/health");
