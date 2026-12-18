<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from "vue";
import { useRouter } from "vue-router";
import { getProducts } from "@/api/products";
import { useFavoritesStore } from "@/store/favoritesStore";
import { useUserStore } from "@/store/userStore";
import type { Product } from "@/types/product";

const products = ref<Product[]>([]);
const loading = ref(true);
const viewport = ref<HTMLDivElement | null>(null);
const viewportWidth = ref(0);
let resizeObserver: ResizeObserver | undefined;
const currentIndex = ref(0);

const favoritesStore = useFavoritesStore();
const userStore = useUserStore();
const router = useRouter();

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

const saleProducts = computed(() => products.value.filter((product) => product.discount > 0));

const maxIndex = computed(() => Math.max(0, saleProducts.value.length - visibleCount.value));

const trackStyle = computed(() => ({
  gap: `${gap}px`,
  transform: `translateX(${currentIndex.value * (cardWidth.value + gap)}px)`,
}));

// شمارش معکوس پایدار ۲۴ ساعته
const remainingSeconds = ref(24 * 60 * 60);

const SALE_END_KEY = "monox-flash-sale-end-time";
const DAY_IN_MS = 24 * 60 * 60 * 1000;

let saleEndTime = 0;

let countdownInterval: ReturnType<typeof setInterval> | undefined;
let sliderInterval: ReturnType<typeof setInterval> | undefined;

const hours = computed(() => String(Math.floor(remainingSeconds.value / 3600)).padStart(2, "0"));

const minutes = computed(() =>
  String(Math.floor((remainingSeconds.value % 3600) / 60)).padStart(2, "0"),
);

const seconds = computed(() => String(remainingSeconds.value % 60).padStart(2, "0"));

function syncCountdown() {
  const now = Date.now();

  if (!saleEndTime) {
    const savedEndTime = Number(localStorage.getItem(SALE_END_KEY));

    saleEndTime = savedEndTime > now ? savedEndTime : now + DAY_IN_MS;

    localStorage.setItem(SALE_END_KEY, String(saleEndTime));
  }

  if (now >= saleEndTime) {
    saleEndTime = now + DAY_IN_MS;
    localStorage.setItem(SALE_END_KEY, String(saleEndTime));
  }

  remainingSeconds.value = Math.max(0, Math.ceil((saleEndTime - now) / 1000));
}

function startCountdown() {
  syncCountdown();

  countdownInterval = setInterval(syncCountdown, 1000);
}

function updateWidth() {
  if (viewport.value) {
    viewportWidth.value = viewport.value.getBoundingClientRect().width;
  }
}

function nextSlide() {
  if (currentIndex.value >= maxIndex.value) {
    currentIndex.value = 0;
  } else {
    currentIndex.value++;
  }
}

function previousSlide() {
  if (currentIndex.value <= 0) {
    currentIndex.value = maxIndex.value;
  } else {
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

const imageModules = import.meta.glob("../assets/Images Products/*", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

function resolveImage(imgSrc: string) {
  if (!imgSrc) return "";
  if (imgSrc.startsWith("http")) return imgSrc;

  const fileName = imgSrc.split("/").pop();
  return imageModules[`../assets/Images Products/${fileName}`] || "";
}

function calculateDiscountPrice(price: number, discount: number) {
  return Math.round(price * (1 - discount / 100));
}

function formatPrice(value: number | string) {
  return Number(value).toLocaleString("fa-IR");
}

onMounted(async () => {
  window.addEventListener("resize", updateWidth);

  try {
    products.value = await getProducts();
  } catch (error) {
    console.error("Flash sale products error:", error);
  } finally {
    loading.value = false;
  }

  await nextTick();

  updateWidth();

  resizeObserver = new ResizeObserver(updateWidth);

  if (viewport.value) {
    resizeObserver.observe(viewport.value);
  }

  startCountdown();
  sliderInterval = setInterval(nextSlide, 3000);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", updateWidth);

  if (countdownInterval) clearInterval(countdownInterval);
  if (sliderInterval) clearInterval(sliderInterval);
  resizeObserver?.disconnect();
});
</script>

<template>
  <section class="flash-sale">
    <div class="flash-background"></div>
    <div class="flash-glow"></div>

    <div class="container position-relative">
      <div class="flash-header">
        <div>
          <span class="flash-label">
            <i class="bi bi-lightning-charge-fill"></i>
            MONOX FLASH SALE
          </span>

          <h2>حراج هیجان‌انگیز Monox</h2>
          <p>فرصت محدوده! محصولات مورد علاقه‌ات رو از دست نده.</p>
        </div>

        <div class="countdown-wrapper">
          <span class="countdown-title">زمان باقی‌مانده</span>

          <div class="countdown">
            <div class="time-box">
              <strong>{{ hours }}</strong>
              <small>ساعت</small>
            </div>

            <span>:</span>

            <div class="time-box">
              <strong>{{ minutes }}</strong>
              <small>دقیقه</small>
            </div>

            <span>:</span>

            <div class="time-box">
              <strong>{{ seconds }}</strong>
              <small>ثانیه</small>
            </div>
          </div>
        </div>
      </div>

      <div class="sale-sign-wrapper">
        <div class="sale-hanging">
          <div class="sale-rope"></div>
          <div class="sale-pin"></div>
        </div>

        <div class="sale-hanging">
          <div class="sale-rope"></div>
          <div class="sale-pin"></div>
        </div>

        <div class="sale-sign">
          <span class="sale-spark spark-one">✦</span>
          <i class="bi bi-lightning-charge-fill"></i>
          <strong>حراج شد!</strong>
          <i class="bi bi-lightning-charge-fill"></i>
          <span class="sale-spark spark-two">✦</span>
        </div>
      </div>

      <div v-if="loading" class="flash-message">در حال بارگذاری محصولات...</div>

      <div v-else-if="saleProducts.length" class="flash-products">
        <div class="flash-controls">
          <button @click="previousSlide" aria-label="محصول قبلی">
            <i class="bi bi-chevron-right"></i>
          </button>

          <button @click="nextSlide" aria-label="محصول بعدی">
            <i class="bi bi-chevron-left"></i>
          </button>
        </div>

        <div ref="viewport" class="slider-viewport">
          <div class="slider-track" :style="trackStyle">
            <div
              v-for="product in saleProducts"
              :key="product.id"
              class="product-slide"
              :style="{ width: `${cardWidth}px` }"
            >
              <a
                :href="router.resolve(`/product/${product.id}`).href"
                target="_blank"
                rel="noopener noreferrer"
                class="flash-card"
              >
                <div class="flash-image">
                  <img :src="resolveImage(product.image)" :alt="product.name" />

                  <span class="flash-discount"> {{ product.discount }}٪ تخفیف </span>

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

                <div class="flash-info">
                  <small>{{ product.brand }}</small>
                  <h3>{{ product.name }}</h3>

                  <del>{{ formatPrice(product.price) }} تومان</del>

                  <strong>
                    {{ formatPrice(calculateDiscountPrice(product.price, product.discount)) }}
                    تومان
                  </strong>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="flash-message">در حال حاضر محصولی برای حراج وجود ندارد.</div>
    </div>
  </section>
</template>

<style scoped>
.flash-sale {
  position: relative;
  overflow: hidden;
  padding: 65px 0;
  direction: rtl;
  color: #fff;
  background: #850d19;
  isolation: isolate;
}

.flash-background {
  position: absolute;
  inset: 0;
  z-index: -2;
  background:
    radial-gradient(circle at 10% 20%, #ed3346 0, transparent 35%),
    radial-gradient(circle at 90% 80%, #51000a 0, transparent 40%),
    linear-gradient(120deg, #a20d20, #650711);
  background-size: 180% 180%;
  animation: backgroundMove 9s ease infinite alternate;
}

.flash-glow {
  position: absolute;
  z-index: -1;
  width: 350px;
  height: 350px;
  top: 20%;
  left: -150px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  filter: blur(80px);
  animation: glowMove 7s ease-in-out infinite alternate;
}

.flash-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
  margin-bottom: 35px;
}

.flash-label {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 13px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 30px;
  font-size: 12px;
  letter-spacing: 1px;
  animation: pulse 2s infinite;
}

.flash-header h2 {
  margin: 18px 0 8px;
  font-size: 30px;
  font-weight: 900;
}

.flash-header p {
  margin: 0;
  color: #ffd9dd;
}

.countdown-wrapper {
  text-align: center;
}

.countdown-title {
  display: block;
  margin-bottom: 10px;
  font-size: 13px;
  color: #ffe1e4;
}

.countdown {
  display: flex;
  align-items: center;
  gap: 10px;
  direction: ltr;
}

.time-box {
  min-width: 65px;
  padding: 10px;
  border-radius: 12px;
  background: rgba(30, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  animation: timeFloat 2s ease-in-out infinite alternate;
}

.time-box strong {
  display: block;
  font-size: 27px;
  font-variant-numeric: tabular-nums;
}

.time-box small {
  font-size: 11px;
  color: #ffd9dd;
}

.slider-viewport {
  overflow: hidden;
  width: 100%;
}

.slider-track {
  display: flex;
  direction: rtl;
  width: max-content;
  transition: transform 0.7s cubic-bezier(0.22, 0.8, 0.25, 1);
}

.product-slide {
  flex: 0 0 auto;
}

.flash-card {
  display: block;
  height: 100%;
  overflow: hidden;
  color: #222;
  text-decoration: none;
  background: #fff;
  border-radius: 16px;
  transition:
    transform 0.35s,
    box-shadow 0.35s;
  animation: cardReveal 0.6s both;
}

.flash-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25);
}

.flash-image {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  background: #f5f5f5;
}

.flash-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s;
}

.flash-card:hover .flash-image img {
  transform: scale(1.08);
}

.flash-discount {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 6px 10px;
  color: #fff;
  background: #d71932;
  border-radius: 7px;
  font-size: 12px;
  font-weight: bold;
}

.favorite-btn {
  position: absolute;
  top: 12px;
  left: 12px;
  width: 38px;
  height: 38px;
  border: 0;
  border-radius: 50%;
  background: #fff;
  cursor: pointer;
}

.favorite-btn .bi-heart-fill {
  color: #dc3545;
}

.flash-info {
  padding: 15px;
}

.flash-info small {
  color: #888;
}

.flash-info h3 {
  margin: 7px 0 14px;
  font-size: 15px;
  font-weight: bold;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.flash-info del {
  display: block;
  color: #999;
  font-size: 12px;
}

.flash-info strong {
  display: block;
  margin-top: 6px;
  color: #d71932;
  font-size: 14px;
}

.flash-controls {
  display: flex;
  justify-content: flex-start;
  gap: 8px;
  margin-bottom: 15px;
}

.flash-controls button {
  width: 40px;
  height: 40px;
  color: #fff;
  background: rgba(255, 255, 255, 0.13);
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 50%;
  transition: 0.2s;
}

.flash-controls button:hover {
  color: #900d1c;
  background: #fff;
}

.flash-message {
  padding: 40px 10px;
  text-align: center;
}

@keyframes backgroundMove {
  from {
    background-position: 0% 50%;
  }
  to {
    background-position: 100% 50%;
  }
}

@keyframes glowMove {
  from {
    transform: translate(0, 0) scale(1);
  }
  to {
    transform: translate(80px, -40px) scale(1.3);
  }
}

@keyframes pulse {
  50% {
    box-shadow: 0 0 18px rgba(255, 255, 255, 0.3);
  }
}

@keyframes timeFloat {
  to {
    transform: translateY(-4px);
  }
}

@keyframes cardReveal {
  from {
    opacity: 0.6;
  }
  to {
    opacity: 1;
  }
}

@media (max-width: 767px) {
  .flash-sale {
    padding: 40px 0;
  }

  .flash-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .flash-header h2 {
    font-size: 23px;
  }

  .countdown-wrapper {
    text-align: right;
  }

  .time-box {
    min-width: 57px;
  }
}
.sale-sign-wrapper {
  position: relative;
  width: fit-content;
  margin: 0 auto 35px;
  padding-top: 65px;
  transform-origin: 50% 0;
  animation: signSwing 3.5s ease-in-out infinite;
  z-index: 2;
}

/* طناب‌ها */
.sale-hanging {
  position: absolute;
  top: 0;
  width: 4px;
  height: 72px;
  z-index: -1;
}

.sale-hanging:first-child {
  right: 50%;
  transform: rotate(20deg);
  transform-origin: top center;
}

.sale-hanging:nth-child(2) {
  left: 50%;
  transform: rotate(-20deg);
  transform-origin: top center;
}

.sale-rope {
  position: absolute;
  inset: 0;
  width: 4px;
  border-radius: 5px;
  background: linear-gradient(90deg, #70421f, #d8a66a, #80502a);
  box-shadow: 0 0 3px rgba(0, 0, 0, 0.3);
}

.sale-pin {
  position: absolute;
  bottom: -6px;
  left: 50%;
  width: 11px;
  height: 11px;
  transform: translateX(-50%);
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #fff4cf, #bd8738 70%);
  border: 1px solid #fff0b5;
}

/* تابلوی چوبی */
.sale-sign {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-width: 205px;
  padding: 12px 25px;
  color: #fff3d4;
  border: 3px solid #8a4c22;
  border-radius: 7px;
  background:
    repeating-linear-gradient(
      0deg,
      rgba(65, 29, 10, 0.13) 0px,
      rgba(65, 29, 10, 0.13) 2px,
      transparent 2px,
      transparent 8px
    ),
    linear-gradient(135deg, #a96732, #713b1d 55%, #9b592b);
  box-shadow:
    0 5px 0 #492512,
    0 9px 18px rgba(0, 0, 0, 0.3),
    inset 0 0 8px rgba(255, 220, 160, 0.2);
}

.sale-sign strong {
  font-size: 23px;
  font-weight: 900;
  white-space: nowrap;
  text-shadow: 1px 2px 3px #351708;
}

.sale-sign > i {
  color: #ffd76b;
  font-size: 18px;
  animation: signLightning 0.8s ease-in-out infinite alternate;
}

.sale-spark {
  position: absolute;
  color: #ffe6a0;
  font-size: 13px;
  animation: sparkGlow 1.2s ease-in-out infinite alternate;
}

.spark-one {
  top: 3px;
  right: 7px;
}

.spark-two {
  bottom: 3px;
  left: 7px;
}

@keyframes signSwing {
  0%,
  100% {
    transform: rotate(4deg);
  }

  50% {
    transform: rotate(-4deg);
  }
}

@keyframes signLightning {
  to {
    opacity: 0.6;
    transform: scale(1.15);
  }
}

@keyframes sparkGlow {
  to {
    opacity: 0.5;
    transform: scale(1.2);
  }
}

@media (max-width: 576px) {
  .sale-sign-wrapper {
    padding-top: 55px;
    margin-bottom: 30px;
  }

  .sale-hanging {
    height: 62px;
  }

  .sale-sign {
    min-width: 185px;
    padding: 10px 20px;
  }

  .sale-sign strong {
    font-size: 21px;
  }
}
</style>
