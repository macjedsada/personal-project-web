import { persist } from "zustand/middleware";
import { create } from "zustand";
import { authApiLogin } from "../api/authApi";

const authStore = (set) => ({
  token: null,
  user: [],
  loginWithZustand: async (value) => {
    try {
      const res = await authApiLogin(value);

      const { payload, token } = res.data;
      set({ token: token, user: payload });
      return { success: true, role: payload.role };
    } catch (error) {
      return { success: false, message: error.response?.data?.message };
    }
  },
  actionLogout: async () => {
    set({ token: null, user: "" });
  },
});
const userStore = create(persist(authStore, { name: "auth-store" }));
export default userStore;
