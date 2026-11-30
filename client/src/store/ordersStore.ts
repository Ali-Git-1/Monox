import { defineStore } from "pinia";
import { ref } from "vue";
import type { CartItem } from "@/store/cartStore";

export interface Order {
  id: number;
  items: CartItem[];
  totalPrice: number;
  date: string;
  status: string;
  statusStep: number;
}

export const useOrdersStore = defineStore("orders", () => {
  const orders = ref<Order[]>([]);

  function getUserOrdersKey(): string | null {
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

    if (!currentUser) {
      return null;
    }

    return `orders_${currentUser.id}`;
  }

  function loadOrders() {
    const key = getUserOrdersKey();

    if (!key) {
      orders.value = [];
      return;
    }

    orders.value = JSON.parse(localStorage.getItem(key) || "[]");
  }

  function saveOrders() {
    const key = getUserOrdersKey();

    if (!key) {
      return;
    }

    localStorage.setItem(key, JSON.stringify(orders.value));
  }

  function addOrder(cartItems: CartItem[], totalPrice: number) {
    const newOrder: Order = {
      id: Date.now(),
      items: JSON.parse(JSON.stringify(cartItems)),
      totalPrice,
      date: new Date().toLocaleString("fa-IR"),
      status: "در انتظار بررسی",
      statusStep: 1,
    };

    orders.value.push(newOrder);

    saveOrders();
  }

  function clearOrders() {
    orders.value = [];
    saveOrders();
  }

  return {
    orders,
    loadOrders,
    addOrder,
    clearOrders,
  };
});
