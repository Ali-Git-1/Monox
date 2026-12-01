<script setup lang="ts">
import { ref, onUnmounted } from "vue";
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
const countdown = ref(0);
let timer: ReturnType<typeof setInterval> | null = null;

const router = useRouter();
const userStore = useUserStore();
const cartStore = useCartStore();
const favoritesStore = useFavoritesStore();

function startCountdown() {
  countdown.value = 60;
  if (timer) clearInterval(timer);
  timer = setInterval(() => {
    countdown.value--;
    if (countdown.value <= 0 && timer) {
      clearInterval(timer);
      timer = null;
    }
  }, 1000);
}

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

function fillDemo() {
  if (step.value === "phone") phone.value = DEMO_PHONE;
  else code.value = DEMO_CODE;
}

function requestOtp() {
  errorMessage.value = "";
  if (phone.value.trim() !== DEMO_PHONE) {
    errorMessage.value = "در نسخه‌ی نمایشی فقط شماره‌ی حساب دمو قابل استفاده است.";
    return;
  }
  step.value = "code";
  code.value = "";
  startCountdown();
}

function resend() {
  if (countdown.value > 0) return;
  code.value = "";
  errorMessage.value = "";
  startCountdown();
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
      <div class="login-logo">MONOX</div>

      <div class="login-icon">
        <i :class="step === 'phone' ? 'bi bi-phone' : 'bi bi-shield-lock'"></i>
      </div>

      <h2>{{ step === "phone" ? "ورود به حساب" : "تأیید شماره" }}</h2>
      <p class="login-sub">
        <template v-if="step === 'phone'">شماره موبایل خود را وارد کنید</template>
        <template v-else>
          کد ۶ رقمی برای
          <span dir="ltr" class="sent-phone">{{ phone }}</span>
          ارسال شد
        </template>
      </p>

      <div class="demo-chip">
        <div class="demo-text">
          <i class="bi bi-stars"></i>
          <span>حساب دمو</span>
          <code dir="ltr">{{ step === "phone" ? DEMO_PHONE : DEMO_CODE }}</code>
        </div>
        <button type="button" class="demo-fill" @click="fillDemo">پر کردن خودکار</button>
      </div>

      <form v-if="step === 'phone'" @submit.prevent="requestOtp">
        <label class="field-label">شماره موبایل</label>
        <input
          v-model="phone"
          type="tel"
          class="login-input"
          placeholder="09xxxxxxxxx"
          dir="ltr"
          required
        />

        <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>

        <button type="submit" class="login-btn">دریافت کد</button>
      </form>

      <form v-else @submit.prevent="verifyOtp">
        <label class="field-label">کد تأیید</label>
        <input
          v-model="code"
          type="text"
          inputmode="numeric"
          maxlength="6"
          class="login-input otp-input"
          placeholder="──────"
          dir="ltr"
          autocomplete="one-time-code"
          required
        />

        <p v-if="errorMessage" class="error-text">{{ errorMessage }}</p>

        <button type="submit" class="login-btn" :disabled="loading">ورود</button>

        <div class="login-links">
          <button type="button" class="link-btn" @click="backToPhone">
            <i class="bi bi-arrow-right"></i> تغییر شماره
          </button>
          <button type="button" class="link-btn" :disabled="countdown > 0" @click="resend">
            {{ countdown > 0 ? `ارسال مجدد (${countdown})` : "ارسال مجدد کد" }}
          </button>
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
  background: linear-gradient(160deg, #f4f4f5, #e9e9ec);
}

.login-box {
  width: 100%;
  max-width: 420px;
  padding: 36px 32px;
  background: #fff;
  border-radius: 24px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.login-logo {
  font-weight: 800;
  letter-spacing: 6px;
  font-size: 18px;
  color: #111;
  margin-bottom: 22px;
}

.login-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #111;
  color: #fff;
  border-radius: 18px;
  font-size: 28px;
}

.login-box h2 {
  font-weight: 800;
  font-size: 22px;
  margin-bottom: 6px;
}

.login-sub {
  color: #777;
  font-size: 14px;
  margin-bottom: 20px;
}

.sent-phone {
  display: inline-block;
  font-weight: 700;
  color: #111;
}

.demo-chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  margin-bottom: 22px;
  background: #f6f6f7;
  border: 1px dashed #c4c4ca;
  border-radius: 14px;
  font-size: 13px;
}

.demo-text {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #555;
}

.demo-text code {
  background: #111;
  color: #fff;
  padding: 2px 8px;
  border-radius: 6px;
  letter-spacing: 1px;
}

.demo-fill {
  border: none;
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 4px 10px;
  font-size: 12px;
  font-family: inherit;
  cursor: pointer;
  transition: 0.2s;
}

.demo-fill:hover {
  background: #111;
  color: #fff;
  border-color: #111;
}

form {
  text-align: right;
}

.field-label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #333;
}

.login-input {
  width: 100%;
  padding: 13px 14px;
  border: 1px solid #ddd;
  border-radius: 12px;
  font-size: 16px;
  background: #fafafa;
  transition: 0.2s;
}

.login-input:focus {
  outline: none;
  border-color: #111;
  background: #fff;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.08);
}

.otp-input {
  text-align: center;
  font-size: 24px;
  letter-spacing: 12px;
  font-weight: 700;
}

.error-text {
  color: #dc3545;
  font-size: 13px;
  margin: 10px 0 0;
}

.login-btn {
  width: 100%;
  margin-top: 18px;
  padding: 14px;
  border: none;
  border-radius: 12px;
  background: #111;
  color: #fff;
  font-family: inherit;
  font-size: 16px;
  cursor: pointer;
  transition: 0.2s;
}

.login-btn:hover {
  background: #333;
}

.login-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.login-links {
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
}

.link-btn {
  border: none;
  background: none;
  font-family: inherit;
  font-size: 13px;
  color: #555;
  cursor: pointer;
}

.link-btn:hover:not(:disabled) {
  color: #111;
  text-decoration: underline;
}

.link-btn:disabled {
  color: #aaa;
  cursor: default;
}

@media (max-width: 576px) {
  .login-box {
    padding: 28px 20px;
  }
}
</style>
