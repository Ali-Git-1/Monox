<template>
  <main class="complete-profile">
    <div class="card">
      <div class="logo">MONOX</div>

      <div class="icon"><i class="bi bi-person-vcard"></i></div>

      <h1>تکمیل اطلاعات</h1>
      <p class="hint">برای ادامه، لطفاً اطلاعات زیر را وارد کنید.</p>

      <form @submit.prevent="handleSubmit">
        <div class="row">
          <div class="field">
            <label for="firstName">نام</label>
            <input id="firstName" v-model="form.firstName" type="text" autocomplete="given-name" />
          </div>

          <div class="field">
            <label for="lastName">نام خانوادگی</label>
            <input id="lastName" v-model="form.lastName" type="text" autocomplete="family-name" />
          </div>
        </div>

        <div class="field">
          <label for="street">آدرس</label>
          <textarea id="street" v-model="form.street" rows="3"></textarea>
        </div>

        <div class="row">
          <div class="field">
            <label for="city">شهر</label>
            <input id="city" v-model="form.city" type="text" />
          </div>

          <div class="field">
            <label for="postalCode">کد پستی</label>
            <input
              id="postalCode"
              v-model="form.postalCode"
              type="text"
              inputmode="numeric"
              maxlength="10"
              dir="ltr"
            />
          </div>
        </div>

        <p v-if="error" class="error">{{ error }}</p>

        <button type="submit" class="submit-btn">ذخیره و ادامه</button>
      </form>
    </div>
  </main>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";

import { useUserStore } from "@/store/userStore";

const router = useRouter();
const userStore = useUserStore();

const form = reactive({
  firstName: userStore.currentUser?.firstName ?? "",
  lastName: userStore.currentUser?.lastName ?? "",
  street: userStore.currentUser?.address?.street ?? "",
  city: userStore.currentUser?.address?.city ?? "",
  postalCode: userStore.currentUser?.address?.postalCode ?? "",
});

const error = ref("");

function handleSubmit() {
  error.value = "";

  if (!form.firstName.trim() || !form.lastName.trim()) {
    error.value = "نام و نام خانوادگی را وارد کنید.";
    return;
  }

  if (!form.street.trim() || !form.city.trim()) {
    error.value = "آدرس و شهر را وارد کنید.";
    return;
  }

  if (!/^\d{10}$/.test(form.postalCode.trim())) {
    error.value = "کد پستی باید ۱۰ رقم باشد.";
    return;
  }

  userStore.updateProfile({
    firstName: form.firstName,
    lastName: form.lastName,
    address: {
      street: form.street.trim(),
      city: form.city.trim(),
      postalCode: form.postalCode.trim(),
    },
  });

  router.push("/");
}
</script>

<style scoped>
.complete-profile {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 30px 15px;
  background: linear-gradient(160deg, #f4f4f5, #e9e9ec);
}

.card {
  width: 100%;
  max-width: 520px;
  background: #fff;
  border: none;
  border-radius: 24px;
  padding: 36px 32px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.1);
}

.logo {
  text-align: center;
  font-weight: 800;
  letter-spacing: 6px;
  font-size: 18px;
  color: #111;
  margin-bottom: 22px;
}

.icon {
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

h1 {
  text-align: center;
  font-size: 22px;
  font-weight: 800;
  margin-bottom: 6px;
}

.hint {
  text-align: center;
  color: #777;
  font-size: 14px;
  margin-bottom: 24px;
}

.row {
  display: flex;
  gap: 12px;
}

.row .field {
  flex: 1;
  min-width: 0;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

.field label {
  font-size: 13px;
  font-weight: 600;
  color: #333;
}

.field input,
.field textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #ddd;
  border-radius: 12px;
  background: #fafafa;
  font: inherit;
  font-size: 15px;
  transition: 0.2s;
}

.field textarea {
  resize: none;
}

.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: #111;
  background: #fff;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.08);
}

.error {
  color: #dc3545;
  font-size: 13px;
  margin-bottom: 12px;
}

.submit-btn {
  width: 100%;
  padding: 14px;
  background: #111;
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  cursor: pointer;
  transition: 0.2s;
}

.submit-btn:hover {
  background: #333;
}

@media (max-width: 576px) {
  .card {
    padding: 28px 20px;
  }

  .row {
    flex-direction: column;
    gap: 0;
  }
}
</style>
