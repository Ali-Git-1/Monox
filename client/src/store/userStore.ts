import { defineStore } from "pinia";
import { ref } from "vue";

export interface User {
  id: string;
  phone: string;
  name: string;
  balance: number;
}

export const useUserStore = defineStore("user", () => {
  const currentUser = ref<User | null>(JSON.parse(localStorage.getItem("currentUser") || "null"));

  function login(user: User) {
    currentUser.value = user;

    localStorage.setItem("currentUser", JSON.stringify(user));
  }

  function logout() {
    currentUser.value = null;

    localStorage.removeItem("currentUser");
    localStorage.removeItem("token");
  }

  function isLoggedIn(): boolean {
    return currentUser.value !== null;
  }

  return {
    currentUser,
    login,
    logout,
    isLoggedIn,
  };
});
