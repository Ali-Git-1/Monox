<script setup lang="ts">
import { useCartStore } from "../store/cartStore";
import { useUserStore } from "../store/userStore";
import { useRouter } from "vue-router";
import { useOrdersStore } from "../store/ordersStore";
import { useWalletStore } from "@/store/walletStore";

const cartStore = useCartStore();
const userStore = useUserStore();
const router = useRouter();
const ordersStore = useOrdersStore();
const walletStore = useWalletStore();

walletStore.loadWallet();

function resolveImage(image: string) {
  return new URL(`../assets/Images Products/${image}`, import.meta.url).href;
}

function finalPrice(price: number, discount?: number) {
  return (price - (price * (discount || 0)) / 100).toLocaleString();
}

function handleOrder() {
  if (!userStore.isLoggedIn()) {
    router.push("/login");
    return;
  }

  if (cartStore.cart.length === 0) {
    alert("سبد خرید شما خالی است.");
    return;
  }

  const totalPrice = cartStore.totalPrice();

  if (walletStore.balance < totalPrice) {
    alert("موجودی کیف پول شما برای این سفارش کافی نیست.");
    router.push({ path: "/account", hash: "#wallet" });

    return;
  }

  const paymentSuccessful = walletStore.decreaseBalance(totalPrice);

  if (!paymentSuccessful) {
    alert("موجودی کیف پول شما کافی نیست.");
    router.push({ path: "/account", hash: "#wallet" });

    return;
  }

  ordersStore.addOrder(cartStore.cart, totalPrice);

  alert("سفارش شما با موفقیت ثبت شد.");

  cartStore.clearCart();
}
</script>

<template>
  <div class="cart-page container py-5">
    <h2 class="cart-title mb-4">سبد خرید</h2>

    <div v-if="cartStore.cart.length === 0" class="empty-cart">
      <i class="bi bi-bag"></i>
      <p>سبد خرید شما خالی است.</p>
    </div>

    <div v-else class="cart-list">
      <div v-for="(item, index) in cartStore.cart" :key="index" class="cart-item">
        <img
          :src="resolveImage(item.product.image)"
          :alt="item.product.name"
          class="cart-item-image"
        />

        <h5 class="cart-item-name">{{ item.product.name }}</h5>

        <div class="cart-item-meta">
          <span>برند: {{ item.product.brand }}</span>
          <span>سایز: {{ item.size }}</span>
          <span>رنگ: {{ item.color }}</span>
        </div>

        <div class="cart-item-price">
          <p v-if="item.product.discount" class="old-price">
            {{ item.product.price.toLocaleString() }} تومان
          </p>
          <p class="new-price">{{ finalPrice(item.product.price, item.product.discount) }} تومان</p>
        </div>

        <div class="cart-item-actions">
          <div class="quantity-box">
            <button @click="cartStore.decreaseQuantity(index)">−</button>
            <span class="quantity-number">{{ item.quantity }}</span>
            <button @click="cartStore.increaseQuantity(index)">+</button>
          </div>

          <button
            class="delete-cart-btn"
            title="حذف محصول"
            @click="cartStore.removeFromCart(index)"
          >
            <i class="bi bi-trash3"></i>
          </button>
        </div>
      </div>

      <div class="cart-summary">
        <div class="cart-total">
          <span class="cart-total-title">مبلغ کل سبد خرید</span>
          <strong>{{ cartStore.totalPrice().toLocaleString() }} تومان</strong>
        </div>

        <button class="order-btn" @click="handleOrder">
          <i class="bi bi-bag-check"></i>
          ثبت سفارش
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-page {
  max-width: 720px;
}

.cart-title {
  text-align: center;
  font-weight: 800;
}

.empty-cart {
  text-align: center;
  padding: 50px 20px;
  color: #777;
  background: #fafafa;
  border-radius: 20px;
}

.empty-cart i {
  font-size: 40px;
  display: block;
  margin-bottom: 12px;
}

.cart-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.cart-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
  padding: 24px 20px;
  background: #fff;
  border: 1px solid #ececec;
  border-radius: 20px;
  box-shadow: 0 6px 22px rgba(0, 0, 0, 0.05);
  transition: box-shadow 0.2s ease;
}

.cart-item:hover {
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.09);
}

.cart-item-image {
  width: 150px;
  height: 170px;
  object-fit: cover;
  border-radius: 16px;
  margin-bottom: 6px;
}

.cart-item-name {
  font-size: 17px;
  font-weight: 700;
  margin: 0;
}

.cart-item-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  font-size: 13px;
  color: #666;
}

.cart-item-meta span {
  background: #f4f4f4;
  padding: 4px 12px;
  border-radius: 20px;
}

.cart-item-price {
  margin-top: 4px;
}

.old-price {
  font-size: 13px;
  color: #999;
  text-decoration: line-through;
  margin: 0;
}

.new-price {
  font-size: 18px;
  font-weight: 800;
  color: #111;
  margin: 0;
}

.cart-item-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 6px;
}

.quantity-box {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 5px 8px;
}

.quantity-box button {
  width: 32px;
  height: 32px;
  border: none;
  background: #111;
  color: #fff;
  border-radius: 8px;
  cursor: pointer;
}

.quantity-number {
  min-width: 24px;
  text-align: center;
  font-weight: 700;
}

.delete-cart-btn {
  width: 40px;
  height: 40px;
  border: 1px solid #f0d0d0;
  background: #fff;
  color: #dc3545;
  border-radius: 10px;
  font-size: 17px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.delete-cart-btn:hover {
  background: #dc3545;
  color: #fff;
  border-color: #dc3545;
}

.cart-summary {
  margin-top: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  background: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 20px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.04);
}

.cart-total {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

.cart-total-title {
  font-size: 14px;
  color: #666;
}

.cart-total strong {
  font-size: 24px;
  color: #111;
}

.order-btn {
  width: 100%;
  max-width: 320px;
  padding: 14px 25px;
  border: none;
  border-radius: 12px;
  background: #111;
  color: #fff;
  font-family: inherit;
  font-size: 16px;
  cursor: pointer;
  transition: 0.2s ease;
}

.order-btn:hover {
  background: #333;
}

.order-btn i {
  margin-left: 8px;
}

@media (min-width: 768px) {
  .cart-item {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    text-align: right;
  }

  .cart-item-meta {
    justify-content: flex-start;
  }

  .cart-item-image {
    margin-bottom: 0;
  }

  .cart-summary {
    flex-direction: row;
    justify-content: space-between;
  }

  .order-btn {
    width: auto;
  }
}
</style>
