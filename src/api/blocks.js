import api from "./axiosInstance";

export const getBlockedIps = () => api.get("/blocked-ips");
export const blockIp = (ip, reason, durationMinutes = 60) =>
  api.post(
    `/block-ip?ip=${ip}&reason=${reason}&durationMinutes=${durationMinutes}`
  );
export const unblockIp = (ip) => api.delete(`/block-ip/${ip}`);
