<script setup lang="ts">
import { useCartStore } from "@/store/cartStore";
import { useUserStore } from "../store/userStore";
import { useRouter } from "vue-router";
import { useFavoritesStore } from "@/store/favoritesStore";
import { useOrdersStore } from "@/store/ordersStore";
import { useWalletStore } from "@/store/walletStore";

const userStore = useUserStore();
const cartStore = useCartStore();
const favoritesStore = useFavoritesStore();
const ordersStore = useOrdersStore();
const router = useRouter();
const walletStore = useWalletStore();

ordersStore.loadOrders();
walletStore.loadWallet();

import { ref, nextTick } from "vue";

const showLogoutModal = ref(false);
const isClosing = ref(false);

function openLogoutModal() {
  isClosing.value = false;
  showLogoutModal.value = true;
}

function closeLogoutModal() {
  isClosing.value = true;
  setTimeout(() => {
    showLogoutModal.value = false;
    isClosing.value = false;
  }, 300);
}

function confirmLogout() {
  cartStore.clearCurrentCart();
  favoritesStore.clearCurrentFavorites();
  userStore.logout();
  router.push("/");
  closeLogoutModal();
}
function handleIncreaseWallet() {
  const amount = Number(prompt("مبلغ مورد نظر را وارد کنید:"));

  if (!amount || amount <= 0) {
    return;
  }

  walletStore.increaseBalance(amount);
}
</script>

<template>
  <div class="account-page">
    <div class="container py-5">
      <div class="account-header mb-5">
        <h1 class="fw-bold">
          سلام {{ userStore.currentUser?.name || userStore.currentUser?.phone }}! 👋
        </h1>

        <p class="text-secondary mb-0">
          {{ userStore.currentUser?.phone }}
        </p>
      </div>

      <div class="row g-4 mb-4">
        <div class="col-12 col-md-6">
          <router-link to="/orders" class="account-card text-decoration-none text-dark">
            <div class="card-icon">
              <i class="bi bi-box-seam"></i>
            </div>

            <div>
              <h5 class="fw-bold">سفارش‌های من</h5>

              <p class="text-secondary mb-0">{{ ordersStore.orders.length }} سفارش ثبت شده</p>
            </div>
          </router-link>
        </div>

        <div class="col-12 col-md-6">
          <router-link to="/favorites" class="account-card text-decoration-none text-dark">
            <div class="card-icon">
              <i class="bi bi-heart"></i>
            </div>

            <div>
              <h5 class="fw-bold">علاقه‌مندی‌ها</h5>

              <p class="text-secondary mb-0">
                {{ favoritesStore.favorites.length }}
                محصول در علاقه‌مندی‌ها
              </p>
            </div>
          </router-link>
        </div>
      </div>
      <div class="col-12 col-md-6">
        <router-link to="/cart" class="account-card text-decoration-none text-dark">
          <div class="card-icon">
            <i class="bi bi-cart3"></i>
          </div>

          <div>
            <h5 class="fw-bold">سبد خرید</h5>

            <p class="text-secondary mb-0">
              {{ cartStore.totalItems() }}
              محصول در سبد خرید
            </p>
          </div>
        </router-link>
      </div>

      <div class="wallet-card mb-4" id="wallet">
        <div class="wallet-icon">
          <i class="bi bi-wallet2"></i>
        </div>

        <div class="wallet-content">
          <span class="text-secondary"> موجودی کیف پول </span>

          <h3 class="fw-bold mb-0">{{ walletStore.balance.toLocaleString() }} تومان</h3>
          <button class="btn btn-dark mt-3" @click="handleIncreaseWallet">
            <i class="bi bi-plus-circle me-2"></i>
            افزایش موجودی
          </button>
        </div>
      </div>

      <div class="account-info-card">
        <h4 class="fw-bold mb-4">
          <i class="bi bi-person-circle me-2"></i>
          اطلاعات حساب
        </h4>

        <div class="info-row">
          <span>نام کاربری</span>
          <strong>
            {{ userStore.currentUser?.name || userStore.currentUser?.phone }}
          </strong>
        </div>

        <div class="info-row">
          <span>شماره موبایل</span>
          <strong>
            {{ userStore.currentUser?.phone }}
          </strong>
        </div>
      </div>

      <div class="logout-section mt-4">
        <button class="btn btn-outline-danger" @click="openLogoutModal">
          <i class="bi bi-box-arrow-right me-2"></i>
          خروج از حساب کاربری
        </button>
      </div>
    </div>
    <Teleport to="body">
      <Transition name="modal-fade">
        <div v-if="showLogoutModal" class="logout-modal-overlay" @click.self="closeLogoutModal">
          <div class="logout-modal" :class="{ closing: isClosing }">
            <div class="logout-modal__icon">
              <i class="bi bi-exclamation-triangle-fill"></i>
            </div>

            <h4 class="logout-modal__title">از حساب خارج می‌شید؟</h4>

            <p class="logout-modal__desc">آیا از این کار مطمئن هستید؟</p>

            <div class="logout-modal__actions">
              <button class="logout-btn logout-btn--cancel" @click="closeLogoutModal">
                <i class="bi bi-x-circle me-1"></i>
                خیر، برگرد
              </button>
              <button class="logout-btn logout-btn--confirm" @click="confirmLogout">
                <i class="bi bi-box-arrow-right me-1"></i>
                بله، خروج
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.logout-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 15, 25, 0.6);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 1rem;
}

.logout-modal {
  background: #fff;
  border-radius: 20px;
  padding: 2.5rem 2rem 2rem;
  max-width: 420px;
  width: 100%;
  text-align: center;
  box-shadow:
    0 25px 60px rgba(0, 0, 0, 0.15),
    0 0 0 1px rgba(0, 0, 0, 0.04);
  transform: scale(1);
  opacity: 1;
  transition:
    transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
    opacity 0.25s ease;
}

.logout-modal.closing {
  transform: scale(0.85);
  opacity: 0;
}

/* آیکون */
.logout-modal__icon {
  width: 72px;
  height: 72px;
  margin: 0 auto 1.25rem;
  border-radius: 50%;
  background: linear-gradient(135deg, #fff5f5, #ffe8e8);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pulse-icon 2s ease-in-out infinite;
}

.logout-modal__icon i {
  font-size: 2rem;
  color: #e74c3c;
}

@keyframes pulse-icon {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.08);
  }
}

.logout-modal__title {
  font-size: 1.35rem;
  font-weight: 800;
  color: #1a1a2e;
  margin-bottom: 0.5rem;
}

.logout-modal__desc {
  color: #6b7280;
  font-size: 0.95rem;
  line-height: 1.7;
  margin-bottom: 1.75rem;
}

.logout-modal__actions {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
}

.logout-btn {
  flex: 1;
  padding: 0.75rem 1rem;
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logout-btn--cancel {
  background: #f3f4f6;
  color: #4b5563;
}

.logout-btn--cancel:hover {
  background: #e5e7eb;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.logout-btn--confirm {
  background: linear-gradient(135deg, #e74c3c, #c0392b);
  color: #fff;
}

.logout-btn--confirm:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(231, 76, 60, 0.35);
}

.logout-btn--confirm:active {
  transform: translateY(0);
}

.modal-fade-enter-active {
  transition: opacity 0.25s ease;
}

.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}
.account-page {
  min-height: 100vh;
  background: #f8f8f8;
}

.account-header h1 {
  font-size: 32px;
}

.account-card {
  height: 100%;
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 25px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  transition: 0.2s ease;
}

.account-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.09);
}

.card-icon,
.wallet-icon {
  width: 55px;
  height: 55px;
  min-width: 55px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  background: #f1f1f1;
  font-size: 24px;
}

.wallet-card {
  margin-top: 50px;
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 25px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.06);
}

.wallet-content {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.account-info-card {
  padding: 30px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.06);
}

.info-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 0;
  border-bottom: 1px solid #eee;
}

.info-row:last-child {
  border-bottom: none;
}

.info-row span {
  color: #777;
}

.logout-section {
  text-align: left;
}

@media (max-width: 576px) {
  .account-header h1 {
    font-size: 25px;
  }

  .account-info-card {
    padding: 20px;
  }

  .info-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 7px;
  }

  .logout-section {
    text-align: center;
  }

  .logout-section .btn {
    width: 100%;
  }
}
</style>
