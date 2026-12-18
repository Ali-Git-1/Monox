<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();

const brands = [
  { name: "Monox", color: "#171717" },
  { name: "Nike", color: "#e63946" },
  { name: "Levis", color: "#c1121f" },
];

function selectBrand(brand: string) {
  const routeData = router.resolve({
    path: "/products/search",
    query: { brand },
  });

  window.open(routeData.href, "_blank");
}
</script>

<template>
  <section class="brand-showcase container py-5">
    <h2 class="text-center mb-4">برندهای منتخب</h2>

    <div class="row g-3">
      <div v-for="brand in brands" :key="brand.name" class="col-12 col-md-4">
        <button
          class="brand-card w-100"
          :class="`brand-${brand.name.toLowerCase()}`"
          @click="selectBrand(brand.name)"
        >
          {{ brand.name }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.brand-card {
  position: relative;
  min-height: 180px;
  overflow: hidden;
  border: none;
  border-radius: 16px;
  background: var(--brand-color);
  color: #fff;
  font-size: 2.5rem;
  font-weight: 900;
  letter-spacing: 2px;
  cursor: pointer;
  transition:
    transform 0.35s ease,
    box-shadow 0.35s ease;
}

.brand-card:hover {
  transform: translateY(-7px) scale(1.02);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.18);
}

.brand-card:active {
  transform: scale(0.98);
}
.brand-monox {
  background: #171717;
  color: #fff;
  font-family: sans-serif;
  letter-spacing: 5px;
}

.brand-nike {
  background: #f5f5f5;
  color: #111;
  font-style: italic;
  letter-spacing: -2px;
}

.brand-levis {
  background: #c1121f;
  color: #fff;
  font-family: Georgia, serif;
  letter-spacing: 1px;
}
.brand-card::before {
  content: "";
  position: absolute;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  top: -90px;
  right: -50px;
  transition: 0.4s ease;
}

.brand-card:hover::before {
  transform: scale(1.4);
}

.brand-card {
  isolation: isolate;
}

.brand-card::before {
  z-index: -1;
}
</style>
