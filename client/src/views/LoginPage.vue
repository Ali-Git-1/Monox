<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useUserStore } from "@/store/userStore";
import { useCartStore } from "@/store/cartStore";
import { useFavoritesStore } from "@/store/favoritesStore";

const DEMO_PHONE = "09120000000";
const DEMO_CODE = "123456";

const phone = ref("");
const code = ref("");
const step = ref<"phone" | "code">("phone");
const errorMessage = ref("");
const loading = ref(false);

const router = useRouter();
const userStore = useUserStore();
const cartStore = useCartStore();
const favoritesStore = useFavoritesStore();

function requestOtp() {
  errorMessage.value = "";
  if (phone.value.trim() !== DEMO_PHONE) {
    errorMessage.value = "در نسخه‌ی نمایشی فقط شماره‌ی حساب دمو قابل استفاده است.";
    return;
  }
  step.value = "code";
  code.value = "";
}

function verifyOtp() {
  errorMessage.value = "";
  if (code.value.trim() !== DEMO_CODE) {
    errorMessage.value = "کد وارد شده اشتباه است.";
    return;
  }
  loading.value = true;
  userStore.login({
    id: "demo",
    phone: DEMO_PHONE,
    name: "کاربر نمایشی",
    balance: 0,
  });
  cartStore.loadCart();
  favoritesStore.loadFavorites();
  loading.value = false;
  router.push(userStore.currentUser?.firstName ? "/" : "/complete-profile");
}

function backToPhone() {
  step.value = "phone";
  code.value = "";
  errorMessage.value = "";
}
</script>

<template>
  <div class="login-page">
    <div class="login-box">
      <h2>ورود به حساب</h2>

      <div class="alert alert-info small mb-4">
        <strong>حساب نمایشی:</strong><br />
        شماره: <span dir="ltr">09120000000</span><br />
        کد: <span dir="ltr">123456</span>
      </div>

      <form v-if="step === 'phone'" @submit.prevent="requestOtp">
        <p class="text-secondary mb-4">شماره موبایل خود را وارد کنید</p>

        <div class="mb-3">
          <label class="form-label">شماره موبایل</label>
          <input
            v-model="phone"
            type="tel"
            class="form-control"
            placeholder="09xxxxxxxxx"
            dir="ltr"
            required
          />
        </div>

        <p v-if="errorMessage" class="text-danger small">{{ errorMessage }}</p>

        <button type="submit" class="btn btn-dark w-100">دریافت کد</button>
      </form>

      <form v-else @submit.prevent="verifyOtp">
        <p class="text-secondary mb-4">کد ۶ رقمی را وارد کنید</p>

        <div class="mb-3">
          <label class="form-label">کد تأیید</label>
          <input
            v-model="code"
            type="text"
            inputmode="numeric"
            maxlength="6"
            class="form-control"
            placeholder="______"
            dir="ltr"
            required
          />
        </div>

        <p v-if="errorMessage" class="text-danger small">{{ errorMessage }}</p>

        <button type="submit" class="btn btn-dark w-100 mb-3" :disabled="loading">ورود</button>

        <div class="small">
          <button type="button" class="btn btn-link p-0" @click="backToPhone">تغییر شماره</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 30px 15px;
  background: #f8f8f8;
}

.login-box {
  width: 100%;
  max-width: 450px;
  padding: 35px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 5px 25px rgba(0, 0, 0, 0.08);
}

.login-box h2 {
  font-weight: 700;
  margin-bottom: 10px;
}

@media (max-width: 576px) {
  .login-box {
    padding: 25px 20px;
  }
}
</style>
