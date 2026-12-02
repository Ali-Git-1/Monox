<template>
  <div v-if="product" class="product-detail-page">
    <div class="container py-5">
      <div class="mb-4 text-secondary small">صفحه اصلی / محصولات / جزئیات محصول</div>

      <div class="row g-4 g-lg-5">
        <div class="col-12 col-lg-6">
          <div class="product-detail-image">
            <img :src="resolveImage(product.image)" :alt="product.name" class="img-fluid" />
          </div>
        </div>

        <div class="col-12 col-lg-6">
          <div class="product-detail-info">
            <small class="text-secondary">{{ product.brand }}</small>

            <h1 class="fw-bold mt-2">{{ product.name }}</h1>

            <div class="d-flex align-items-center gap-2 my-3">
              <div class="text-warning">★★★★★</div>

              <span class="text-secondary small"> رضایت کاربران </span>
            </div>

            <hr />

            <div class="price-section my-4">
              <template v-if="product.discount > 0">
                <del class="text-secondary"> {{ formatPrice(product.price) }} تومان </del>

                <div class="fw-bold fs-3 text-danger mt-1">
                  {{ formatPrice(product.price - (product.price * product.discount) / 100) }}
                  تومان
                </div>

                <span class="badge bg-danger mt-2"> {{ product.discount }}٪ تخفیف </span>
              </template>

              <template v-else>
                <div class="fw-bold fs-3 mt-1">{{ formatPrice(product.price) }} تومان</div>
              </template>
            </div>

            <div class="my-4">
              <h6 class="fw-bold mb-3">رنگ</h6>

              <div class="d-flex align-items-center gap-3">
                <button
                  class="detail-color"
                  :class="[product.color, { selected: selectedColor === product.color }]"
                  :title="getColorName(product.color)"
                  :aria-label="`رنگ ${getColorName(product.color)}`"
                  @click="selectedColor = product.color"
                ></button>

                <span class="text-secondary small">
                  {{ getColorName(product.color) }}
                </span>
              </div>
            </div>

            <div class="my-4">
              <h6 class="fw-bold mb-3">سایز</h6>

              <div class="d-flex gap-2 flex-wrap">
                <button
                  v-for="size in product.size"
                  :key="size"
                  class="detail-size"
                  :class="{ selected: selectedSize === size }"
                  @click="selectedSize = size"
                >
                  {{ size }}
                </button>
              </div>
            </div>

            <button class="btn btn-dark btn-lg w-100 rounded-3 mt-3" @click="addToCart">
              <i class="bi bi-cart3 me-2"></i>
              افزودن به سبد خرید
            </button>

            <p v-if="cartMessage" class="text-center mt-3 mb-0">
              {{ cartMessage }}
            </p>

            <button class="btn btn-outline-dark w-100 mt-2 rounded-3" @click="toggleFavorite">
              <i
                :class="
                  favoritesStore.isFavorite(product.id)
                    ? 'bi bi-heart-fill text-danger'
                    : 'bi bi-heart'
                "
                class="me-2"
              ></i>

              {{
                favoritesStore.isFavorite(product.id) ? "حذف از علاقه‌مندی" : "افزودن به علاقه‌مندی"
              }}
            </button>

            <div class="guarantee-box mt-4 p-3 rounded-3">
              <div class="d-flex align-items-center gap-3">
                <i class="bi bi-shield-check fs-3"></i>

                <div>
                  <strong> ضمانت اصالت کالا </strong>

                  <p class="small text-secondary mb-0 mt-1">تضمین کیفیت و اصالت محصول</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="product-description mt-5 pt-4">
        <h3 class="fw-bold mb-4">مشخصات محصول</h3>

        <div class="row g-3">
          <div class="col-12 col-md-6">
            <div class="spec-item">
              <span>جنس</span>
              <strong>نخ و پنبه</strong>
            </div>
          </div>

          <div class="col-12 col-md-6">
            <div class="spec-item">
              <span>نوع</span>
              <strong>پیراهن مردانه</strong>
            </div>
          </div>

          <div class="col-12 col-md-6">
            <div class="spec-item">
              <span>مناسب برای</span>
              <strong>استفاده روزمره</strong>
            </div>
          </div>

          <div class="col-12 col-md-6">
            <div class="spec-item">
              <span>کشور تولیدکننده</span>
              <strong>ایران</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <Footer />
</template>
<script setup lang="ts">
import { ref, watch } from "vue";
import { useRoute } from "vue-router";
import { getProduct } from "@/api/products";
import type { Product } from "@/types/product";

import Footer from "@/components/Footer.vue";
import { useCartStore } from "@/store/cartStore";
import { useFavoritesStore } from "@/store/favoritesStore";
import { useUserStore } from "@/store/userStore";

const route = useRoute();

const cartStore = useCartStore();

const favoritesStore = useFavoritesStore();

const userStore = useUserStore();

const selectedSize = ref<string | null>(null);
const cartMessage = ref<string>("");
const selectedColor = ref<string | null>(null);

function toggleFavorite() {
  const current = product.value;
  if (!current) return;

  if (!userStore.isLoggedIn()) {
    alert("برای افزودن محصول به علاقه‌مندی، ابتدا وارد حساب کاربری شوید.");
    return;
  }

  favoritesStore.toggleFavorite(current);
}

function addToCart() {
  const current = product.value;
  if (!current) return;

  if (!selectedSize.value) {
    cartMessage.value = "لطفاً ابتدا سایز محصول را انتخاب کنید.";
    return;
  }

  cartStore.addToCart(current, selectedSize.value, selectedColor.value);

  cartMessage.value = "محصول با موفقیت به سبد خرید اضافه شد.";
}

const product = ref<Product | null>(null);

async function loadProduct() {
  try {
    product.value = await getProduct(Number(route.params.id));
  } catch (e) {
    product.value = null;
    console.error(e);
  }
}

watch(() => route.params.id, loadProduct, { immediate: true });

function formatPrice(price: number) {
  return price.toLocaleString("fa-IR");
}
const imageModules = import.meta.glob("../assets/Images Products/*", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const resolveImage = (imgSrc: string) => {
  if (!imgSrc) return "";

  if (imgSrc.startsWith("http")) return imgSrc;

  const fileName = imgSrc.split("/").pop();
  return imageModules[`../assets/Images Products/${fileName}`] || "";
};

function getColorName(color: string) {
  const colors: Record<string, string> = {
    black: "مشکی",
    white: "سفید",
    gray: "خاکستری",
    blue: "آبی",
    green: "سبز",
  };

  return colors[color] || color;
}
</script>
<style scoped>
.product-detail-page {
  overflow-x: hidden;
}

@media (max-width: 991.98px) {
  .product-detail-page .row {
    --bs-gutter-x: 0;
  }
}

.product-detail-page {
  direction: rtl;
  background: #fff;
  min-height: 100vh;
}

/* عکس محصول */

.product-detail-image {
  width: 100%;
  background: #f5f5f5;
  border-radius: 18px;
  overflow: hidden;
}

.product-detail-image img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

/* رنگ */

.detail-color {
  width: 34px;
  height: 34px;

  border-radius: 50%;

  border: 2px solid #fff;

  box-shadow: 0 0 0 1px #ddd;

  cursor: pointer;
}

.detail-color.black {
  background: #111;
}

.detail-color.white {
  background: #fff;
}

.detail-color.green {
  background: #526b4f;
}
.detail-color.selected {
  box-shadow: 0 0 0 2px #212529;
}

/* سایز */

.detail-size {
  width: 50px;
  height: 42px;

  background: #fff;

  border: 1px solid #ddd;

  border-radius: 8px;

  cursor: pointer;
}

.detail-size:hover {
  background: #111;
  color: #fff;
}

.detail-size.selected {
  background: #212529;
  color: #fff;
  border-color: #212529;
}

/* ضمانت */

.guarantee-box {
  background: #f7f7f7;
}

/* مشخصات */

.spec-item {
  display: flex;
  justify-content: space-between;

  padding: 18px;

  background: #f8f8f8;

  border-radius: 10px;
}

.spec-item span {
  color: #777;
}

/* موبایل */

@media (max-width: 767.98px) {
  .product-detail-page .container {
    padding-top: 30px !important;
  }

  .product-detail-info h1 {
    font-size: 25px;
  }

  .product-detail-image img {
    aspect-ratio: 1 / 1;
  }
}
</style>
