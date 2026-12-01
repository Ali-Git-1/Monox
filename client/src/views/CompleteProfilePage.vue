<template>
  <main class="complete-profile">
    <div class="card">
      <h1>تکمیل اطلاعات</h1>
      <p class="hint">برای ادامه خرید، لطفاً اطلاعات زیر را وارد کنید.</p>

      <form @submit.prevent="handleSubmit">
        <div class="row">
          <div class="field">
            <label for="firstName">نام</label>
            <input id="firstName" v-model="form.firstName" type="text" />
          </div>

          <div class="field">
            <label for="lastName">نام خانوادگی</label>
            <input id="lastName" v-model="form.lastName" type="text" />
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
            <input id="postalCode" v-model="form.postalCode" type="text" inputmode="numeric" />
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
  display: flex;
  justify-content: center;
  padding: 40px 16px;
}

.card {
  width: 100%;
  max-width: 560px;
  background: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 12px;
  padding: 24px;
}

h1 {
  font-size: 1.4rem;
  margin-bottom: 8px;
}

.hint {
  color: #666;
  margin-bottom: 20px;
}

.row {
  display: flex;
  gap: 12px;
}

.row .field {
  flex: 1;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 14px;
}

.field label {
  font-size: 0.9rem;
  color: #333;
}

.field input,
.field textarea {
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font: inherit;
}

.error {
  color: #c62828;
  margin-bottom: 12px;
}

.submit-btn {
  width: 100%;
  padding: 12px;
  background: #111;
  color: #fff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
</style>
