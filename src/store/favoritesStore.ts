import { defineStore } from "pinia";
import { ref } from "vue";
import type { Product } from "@/types/product";

export const useFavoritesStore = defineStore("favorites", () => {
  const favorites = ref<Product[]>([]);

  function getUserFavoritesKey(): string {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

    if (!currentUser) {
      return "favorites_guest";
    }

    return `favorites_${currentUser.id}`;
  }

  function loadFavorites() {
    const key = getUserFavoritesKey();

    favorites.value = JSON.parse(localStorage.getItem(key) || "[]");
  }

  function saveFavorites() {
    const key = getUserFavoritesKey();

    localStorage.setItem(key, JSON.stringify(favorites.value));
  }

  function toggleFavorite(product: Product) {
    const index = favorites.value.findIndex((item) => item.id === product.id);

    if (index === -1) {
      favorites.value.push(product);
    } else {
      favorites.value.splice(index, 1);
    }

    saveFavorites();
  }

  function isFavorite(productId: Product["id"]): boolean {
    return favorites.value.some((item) => item.id === productId);
  }

  function clearFavorites() {
    favorites.value = [];
    saveFavorites();
  }

  function clearCurrentFavorites() {
    favorites.value = [];
  }

  return {
    favorites,
    loadFavorites,
    toggleFavorite,
    isFavorite,
    clearFavorites,
    clearCurrentFavorites,
  };
});
