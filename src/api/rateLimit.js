import api from "./axiosInstance";

export const checkLimit = (apiKey, endpoint, ip) =>
  api.post("/check-limit", null, {
    headers: { "X-API-KEY": apiKey },
    params: { endpoint, ip },
  });
