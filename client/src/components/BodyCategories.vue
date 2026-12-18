<script setup lang="ts">
import { useRouter } from "vue-router";

import topwear from "@/assets/images/topwear.webp";
import bottomwear from "@/assets/images/bottomwear.webp";

const router = useRouter();

function goToCategory(category: "upper-body" | "bottom-body") {
  const routeData = router.resolve(`/products/${category}`);
  window.open(routeData.href, "_blank");
}
</script>

<template>
  <section class="body-categories">
    <div class="category-card" @click="goToCategory('upper-body')">
      <img :src="topwear" alt="لباس‌های بالاتنه" />
      <div class="category-overlay">
        <span>استایل مردانه</span>
        <h2>لباس‌های بالاتنه</h2>
      </div>
    </div>

    <div class="category-card" @click="goToCategory('bottom-body')">
      <img :src="bottomwear" alt="لباس‌های پایین‌تنه" />
      <div class="category-overlay">
        <span>استایل مردانه</span>
        <h2>لباس‌های پایین‌تنه</h2>
      </div>
    </div>
  </section>
</template>

<style scoped>
.body-categories {
  width: 94%;
  margin: 45px auto;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
}

.category-card {
  position: relative;
  height: 320px;
  overflow: hidden;
  border-radius: 12px;
  cursor: pointer;
}

.category-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.category-card:hover img {
  transform: scale(1.05);
}

.category-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 28px;
  color: white;
  background: linear-gradient(transparent 35%, rgba(0, 0, 0, 0.65));
}

.category-overlay span {
  font-size: 13px;
  margin-bottom: 8px;
}

.category-overlay h2 {
  font-size: 25px;
  font-weight: 700;
  margin: 0;
}

@media (max-width: 768px) {
  .body-categories {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .category-card {
    height: 260px;
  }
}
</style>
