import { defineStore } from "pinia";
import { ref } from "vue";
import type { Product } from "@/types/product";

export interface CartItem {
  product: Product;
  size: string | null;
  color: string | null;
  quantity: number;
}

export const useCartStore = defineStore("cart", () => {
  const cart = ref<CartItem[]>([]);

  function getUserCartKey(): string {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

    if (!currentUser) {
      return "cart_guest";
    }

    return `cart_${currentUser.id}`;
  }

  function loadCart() {
    const key = getUserCartKey();
    cart.value = JSON.parse(localStorage.getItem(key) || "[]");
  }

  function saveCart() {
    const key = getUserCartKey();
    localStorage.setItem(key, JSON.stringify(cart.value));
  }

  function addToCart(product: Product, size: string | null = null, color: string | null = null) {
    const existingItem = cart.value.find(
      (item) => item.product.id === product.id && item.size === size && item.color === color,
    );

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.value.push({
        product,
        size,
        color,
        quantity: 1,
      });
    }

    saveCart();
  }

  function removeFromCart(index: number) {
    cart.value.splice(index, 1);
    saveCart();
  }

  function increaseQuantity(index: number) {
    cart.value[index].quantity++;
    saveCart();
  }

  function decreaseQuantity(index: number) {
    if (cart.value[index].quantity > 1) {
      cart.value[index].quantity--;
    } else {
      cart.value.splice(index, 1);
    }

    saveCart();
  }

  function clearCart() {
    cart.value = [];
    saveCart();
  }

  function clearCurrentCart() {
    cart.value = [];
  }

  const totalItems = (): number => {
    return cart.value.reduce((total, item) => total + item.quantity, 0);
  };

  const totalPrice = (): number => {
    return cart.value.reduce((total, item) => {
      const price = item.product.price;
      const discount = item.product.discount || 0;

      const finalPrice = price - (price * discount) / 100;

      return total + finalPrice * item.quantity;
    }, 0);
  };

  return {
    cart,
    loadCart,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    clearCurrentCart,
    totalItems,
    totalPrice,
  };
});
