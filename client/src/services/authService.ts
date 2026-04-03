import { api } from "@/api/api";
import { LoginPayload, SignupPayload, User } from "@/types/types";

export const authService = {
  login: async (data: LoginPayload): Promise<User> => {
    const res = await api.post("/auth/login", data);
    return res.data;
  },

  signup: async (data: SignupPayload): Promise<User> => {
    const res = await api.post("/auth/register", data);
    return res.data;
  },

  logout: async () => {
    await api.post("/auth/logout");
  },

  getUser: async (): Promise<User> => {
    const res = await api.get("/auth/user");
    return res.data;
  },
};