import { defineStore } from "pinia";
import { ref } from "vue";

export interface Address {
  street: string;
  city: string;
  postalCode: string;
}

export interface User {
  id: string;
  phone: string;
  name: string;
  firstName?: string;
  lastName?: string;
  address?: Address;
  balance: number;
}

export interface ProfileInput {
  firstName: string;
  lastName: string;
  address: Address;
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

  function updateProfile(data: ProfileInput) {
    if (!currentUser.value) return;

    const firstName = data.firstName.trim();
    const lastName = data.lastName.trim();

    currentUser.value = {
      ...currentUser.value,
      firstName,
      lastName,
      name: `${firstName} ${lastName}`,
      address: data.address,
    };

    localStorage.setItem("currentUser", JSON.stringify(currentUser.value));
  }

  function isLoggedIn(): boolean {
    return currentUser.value !== null;
  }

  return {
    currentUser,
    login,
    logout,
    isLoggedIn,
    updateProfile,
  };
});
