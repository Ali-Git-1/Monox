<script setup lang="ts">
import { ref, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { useUserStore } from "@/store/userStore";
import { useCartStore } from "@/store/cartStore";
import { useFavoritesStore } from "@/store/favoritesStore";

interface ServerUser {
  id: string;
  phone: string;
  name: string;
  balance: number;
}

interface VerifyResponse {
  token: string;
  user: ServerUser;
}

const phone = ref("");
const code = ref("");
const step = ref<"phone" | "code">("phone");
const errorMessage = ref("");
const loading = ref(false);
const resendSeconds = ref(0);
let timer: number | undefined;

const router = useRouter();
const userStore = useUserStore();
const cartStore = useCartStore();
const favoritesStore = useFavoritesStore();

async function post<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(`/api${url}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "خطا در ارتباط با سرور");
  return data as T;
}

function startResendTimer(seconds: number) {
  resendSeconds.value = seconds;
  clearInterval(timer);
  timer = window.setInterval(() => {
    resendSeconds.value--;
    if (resendSeconds.value <= 0) clearInterval(timer);
  }, 1000);
}

async function requestOtp() {
  errorMessage.value = "";
  loading.value = true;
  try {
    await post<{ ok: boolean }>("/auth/request-otp", { phone: phone.value });
    step.value = "code";
    code.value = "";
    startResendTimer(60);
  } catch (err) {
    errorMessage.value = (err as Error).message;
    if (resendSeconds.value > 0) return;
  } finally {
    loading.value = false;
  }
}

async function verifyOtp() {
  errorMessage.value = "";
  loading.value = true;
  try {
    const data = await post<VerifyResponse>("/auth/verify-otp", {
      phone: phone.value,
      code: code.value,
    });

    localStorage.setItem("token", data.token);
    userStore.login(data.user);
    cartStore.loadCart();
    favoritesStore.loadFavorites();
    router.push("/");
  } catch (err) {
    errorMessage.value = (err as Error).message;
  } finally {
    loading.value = false;
  }
}

function backToPhone() {
  step.value = "phone";
  code.value = "";
  errorMessage.value = "";
}

onUnmounted(() => clearInterval(timer));
</script>

<template>
  <div class="login-page">
    <div class="login-box">
      <h2>ورود به حساب</h2>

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

        <button type="submit" class="btn btn-dark w-100" :disabled="loading">
          {{ loading ? "در حال ارسال..." : "دریافت کد" }}
        </button>
      </form>

      <form v-else @submit.prevent="verifyOtp">
        <p class="text-secondary mb-4">کد ۶ رقمی ارسال‌شده به {{ phone }} را وارد کنید</p>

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

        <button type="submit" class="btn btn-dark w-100 mb-3" :disabled="loading">
          {{ loading ? "در حال بررسی..." : "ورود" }}
        </button>

        <div class="d-flex justify-content-between small">
          <button type="button" class="btn btn-link p-0" @click="backToPhone">تغییر شماره</button>
          <button
            type="button"
            class="btn btn-link p-0"
            :disabled="resendSeconds > 0 || loading"
            @click="requestOtp"
          >
            {{ resendSeconds > 0 ? `ارسال مجدد (${resendSeconds})` : "ارسال مجدد کد" }}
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
