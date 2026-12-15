<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { getProducts } from "@/api/products";
import type { Product } from "@/types/product";
import ProductSlider from "./ProductSlider.vue";

const products = ref<Product[]>([]);
const loading = ref(true);
const error = ref("");

const saleProducts = computed(() => products.value.filter((product) => product.discount > 0));

const specialDiscountProducts = computed(() =>
  products.value.filter((product) => product.discount >= 20),
);

const shirtProducts = computed(() => products.value.filter((product) => product.type === "پیراهن"));

const trousersProducts = computed(() =>
  products.value.filter((product) => product.type === "شلوار"),
);

onMounted(async () => {
  try {
    products.value = await getProducts();
  } catch (e) {
    error.value = "بارگذاری محصولات با خطا مواجه شد.";
    console.error(e);
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <section class="product-showcase container py-5">
    <div v-if="loading" class="text-center py-5">در حال بارگذاری محصولات...</div>

    <div v-else-if="error" class="text-center text-danger py-5">
      {{ error }}
    </div>

    <template v-else>
      <ProductSlider title="محصولات حراج" :products="saleProducts" />

      <ProductSlider title="تخفیف‌های ویژه" :products="specialDiscountProducts" />

      <ProductSlider title="پیراهن مردانه" :products="shirtProducts" />

      <ProductSlider title="شلوار مردانه" :products="trousersProducts" />
    </template>
  </section>
</template>

<style scoped>
.product-showcase {
  direction: rtl;
}
</style>
