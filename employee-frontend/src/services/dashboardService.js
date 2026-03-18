import api from "./api";

export const getAdminStats = async () => {
  const response = await api.get("/dashboard/admin/stats");
  return response.data;
};

export const getUserStats = async () => {
  const response = await api.get("/dashboard/user/stats");
  return response.data;
};