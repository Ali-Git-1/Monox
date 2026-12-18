<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from "vue";
import { useRouter } from "vue-router";
import { useFavoritesStore } from "@/store/favoritesStore";
import { useUserStore } from "@/store/userStore";
import type { Product } from "@/types/product";

const props = defineProps<{
  title: string;
  products: Product[];
}>();

const router = useRouter();
const favoritesStore = useFavoritesStore();
const userStore = useUserStore();

const viewport = ref<HTMLDivElement | null>(null);
let resizeObserver: ResizeObserver | undefined;
const viewportWidth = ref(0);
const currentIndex = ref(0);

const gap = 16;

const visibleCount = computed(() => {
  if (viewportWidth.value >= 992) return 4;
  if (viewportWidth.value >= 576) return 3;
  return 2;
});

const cardWidth = computed(() => {
  if (!viewportWidth.value) return 0;

  return (viewportWidth.value - gap * (visibleCount.value - 1)) / visibleCount.value;
});

const maxIndex = computed(() => Math.max(0, props.products.length - visibleCount.value));

const trackStyle = computed(() => ({
  gap: `${gap}px`,
  transform: `translateX(${currentIndex.value * (cardWidth.value + gap)}px)`,
}));

function updateWidth() {
  if (viewport.value) {
    viewportWidth.value = viewport.value.getBoundingClientRect().width;
  }
}

function nextSlide() {
  if (currentIndex.value < maxIndex.value) {
    currentIndex.value++;
  }
}

function previousSlide() {
  if (currentIndex.value > 0) {
    currentIndex.value--;
  }
}

function handleFavorite(product: Product) {
  if (!userStore.isLoggedIn()) {
    router.push("/login");
    return;
  }

  favoritesStore.toggleFavorite(product);
}

function resolveImage(imgSrc: string) {
  if (!imgSrc) return "";
  if (imgSrc.startsWith("http")) return imgSrc;

  const fileName = imgSrc.split("/").pop();

  return imageModules[`../assets/Images Products/${fileName}`] || "";
}

const imageModules = import.meta.glob("../assets/Images Products/*", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const calculateDiscountPrice = (price: number, discount: number) =>
  Math.round(price * (1 - discount / 100));

const formatPrice = (value: number | string) => Number(value).toLocaleString("fa-IR");

watch(maxIndex, (value) => {
  currentIndex.value = Math.min(currentIndex.value, value);
});

watch(
  viewport,
  async (element) => {
    resizeObserver?.disconnect();

    if (!element) return;

    await nextTick();

    updateWidth();

    resizeObserver = new ResizeObserver(updateWidth);
    resizeObserver.observe(element);
  },
  { flush: "post" },
);

onMounted(() => {
  window.addEventListener("resize", updateWidth);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", updateWidth);
  resizeObserver?.disconnect();
});
</script>

<template>
  <section v-if="products.length" class="product-slider-section">
    <div class="d-flex align-items-center justify-content-between mb-4">
      <h2 class="fw-bold mb-0">{{ title }}</h2>

      <div class="slider-controls d-flex gap-2">
        <button
          class="slider-arrow"
          :disabled="currentIndex === 0"
          @click="previousSlide"
          aria-label="محصول قبلی"
        >
          <i class="bi bi-chevron-right"></i>
        </button>

        <button
          class="slider-arrow"
          :disabled="currentIndex >= maxIndex"
          @click="nextSlide"
          aria-label="محصول بعدی"
        >
          <i class="bi bi-chevron-left"></i>
        </button>
      </div>
    </div>

    <div ref="viewport" class="slider-viewport">
      <div class="slider-track" :style="trackStyle">
        <div
          v-for="(product, index) in products"
          :key="product.id"
          class="product-slide"
          :style="{ width: `${cardWidth}px` }"
        >
          <a
            :href="router.resolve(`/product/${product.id}`).href"
            target="_blank"
            rel="noopener noreferrer"
            class="product-card h-100 d-flex flex-column text-decoration-none text-dark"
          >
            <div class="product-image">
              <img :src="resolveImage(product.image)" :alt="product.name" class="img-fluid w-100" />

              <span v-if="product.discount > 0" class="discount-badge">
                {{ product.discount }}٪
              </span>

              <button
                class="favorite-btn"
                @click.prevent="handleFavorite(product)"
                aria-label="افزودن به علاقه‌مندی‌ها"
              >
                <i
                  :class="
                    favoritesStore.isFavorite(product.id) ? 'bi bi-heart-fill' : 'bi bi-heart'
                  "
                ></i>
              </button>
            </div>

            <div class="product-info p-3">
              <small class="text-secondary">{{ product.brand }}</small>

              <h6 class="fw-bold mt-1 text-truncate">
                {{ product.name }}
              </h6>

              <div class="mt-3">
                <template v-if="product.discount > 0">
                  <del class="text-secondary small d-block">
                    {{ formatPrice(product.price) }} تومان
                  </del>

                  <div class="fw-bold text-danger mt-1">
                    {{ formatPrice(calculateDiscountPrice(product.price, product.discount)) }}
                    تومان
                  </div>
                </template>

                <div v-else class="fw-bold mt-1">{{ formatPrice(product.price) }} تومان</div>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.product-slider-section {
  direction: rtl;
  margin-bottom: 65px;
}

.product-slider-section h2 {
  font-size: 23px;
}

.slider-viewport {
  width: 100%;
  overflow: hidden;
}

.slider-track {
  display: flex;
  direction: rtl;
  width: max-content;
  transition: transform 0.45s ease;
}

.product-slide {
  flex: 0 0 auto;
}

.product-card {
  cursor: pointer;
  background: #fff;
  border: 1px solid #eee;
  border-radius: 14px;
  overflow: hidden;
  transition: 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
}

.product-image {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background: #f5f5f5;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: 0.4s;
}

.product-card:hover .product-image img {
  transform: scale(1.04);
}

.discount-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: #111;
  color: #fff;
  padding: 5px 9px;
  border-radius: 6px;
  font-size: 12px;
}

.favorite-btn {
  position: absolute;
  top: 10px;
  left: 10px;
  width: 38px;
  height: 38px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  cursor: pointer;
  z-index: 2;
}

.favorite-btn i {
  font-size: 17px;
}

.favorite-btn .bi-heart-fill {
  color: #dc3545;
}

.slider-arrow {
  width: 40px;
  height: 40px;
  border: 1px solid #ddd;
  border-radius: 50%;
  background: #fff;
  transition: 0.2s;
}

.slider-arrow:hover:not(:disabled) {
  background: #111;
  color: #fff;
  border-color: #111;
}

.slider-arrow:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

@media (max-width: 575px) {
  .product-slider-section h2 {
    font-size: 18px;
  }

  .product-info {
    padding: 10px !important;
  }

  .product-info h6 {
    font-size: 12px;
  }
}
</style>
