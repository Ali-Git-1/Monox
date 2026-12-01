<template>
  <div class="site-header">
    <header class="header">
      <!-- Top Bar -->
      <div class="top-bar bg-dark text-white text-center py-2">
        ارسال رایگان برای سفارش‌های بالای ۲ میلیون تومان
      </div>

      <!-- ========================= -->
      <!-- Desktop / Main Header -->
      <!-- ========================= -->

      <div class="header-main">
        <!-- Mobile Menu Button (Right Side) -->
        <button class="mobile-menu-btn" type="button" @click="mobileMenuOpen = !mobileMenuOpen">
          <i :class="mobileMenuOpen ? 'bi bi-x-lg' : 'bi bi-list'"></i>
        </button>

        <div class="header-logo">
          <router-link to="/" class="logo"> MONOX </router-link>
        </div>
        <!-- Search -->
        <div class="search-box">
          <i class="bi bi-search"></i>

          <input
            v-model="searchText"
            type="text"
            placeholder="لباس مورد نظر را سرچ کن و Enter رو بزن..."
            @keyup.enter="handleSearch"
          />
        </div>

        <!-- Actions (Mobile Bottom Bar) -->
        <div class="header-actions">
          <!-- Favorites -->
          <router-link
            to="/favorites"
            class="header-icon"
            active-class="active"
            title="علاقه‌مندی‌ها"
          >
            <i
              :class="favoritesStore.favorites.length > 0 ? 'bi bi-heart-fill' : 'bi bi-heart'"
            ></i>
            <span class="mobile-action-text">علاقه‌مندی</span>

            <span v-if="favoritesStore.favorites.length > 0" class="icon-badge">
              {{ favoritesStore.favorites.length }}
            </span>
          </router-link>

          <!-- Cart -->
          <router-link to="/cart" class="header-icon" active-class="active" title="سبد خرید">
            <i class="bi bi-bag"></i>
            <span class="mobile-action-text">سبد خرید</span>

            <span v-if="cartStore.totalItems() > 0" class="icon-badge">
              {{ cartStore.totalItems() }}
            </span>
          </router-link>

          <!-- Account -->
          <router-link v-if="!isLoggedIn" to="/login" class="login-link" active-class="active">
            <i class="bi bi-person"></i>
            <span>ورود | ثبت نام</span>
          </router-link>

          <router-link v-else to="/account" class="user-link" active-class="active">
            <i class="bi bi-person"></i>

            <span>
              {{ userStore.currentUser?.name || userStore.currentUser?.phone }}
            </span>
          </router-link>
        </div>
      </div>

      <div v-if="mobileMenuOpen" class="mobile-menu">
        <!-- Home -->

        <router-link to="/" class="mobile-link" @click="mobileMenuOpen = false">
          صفحه اصلی
        </router-link>

        <!-- Simple -->

        <div class="mobile-category">
          <button class="mobile-category-btn" @click="mobileSimpleOpen = !mobileSimpleOpen">
            <span>ساده</span>

            <i :class="mobileSimpleOpen ? 'bi bi-chevron-up' : 'bi bi-chevron-down'"></i>
          </button>

          <div v-if="mobileSimpleOpen" class="mobile-submenu">
            <router-link to="/products/simple" @click="mobileMenuOpen = false">
              همه محصولات ساده
            </router-link>

            <router-link to="/products/simple" @click="mobileMenuOpen = false"> تیشرت </router-link>

            <router-link to="/products/simple" @click="mobileMenuOpen = false">
              پیراهن
            </router-link>

            <router-link to="/products/simple" @click="mobileMenuOpen = false">
              هودی و سویشرت
            </router-link>
          </div>
        </div>

        <!-- Formal -->

        <div class="mobile-category">
          <button class="mobile-category-btn" @click="mobileFormalOpen = !mobileFormalOpen">
            <span>شیک و مجلسی</span>

            <i :class="mobileFormalOpen ? 'bi bi-chevron-up' : 'bi bi-chevron-down'"></i>
          </button>

          <div v-if="mobileFormalOpen" class="mobile-submenu">
            <router-link to="/products/formal" @click="mobileMenuOpen = false">
              همه محصولات رسمی
            </router-link>

            <router-link to="/products/formal" @click="mobileMenuOpen = false">
              کت و شلوار
            </router-link>

            <router-link to="/products/formal" @click="mobileMenuOpen = false"> کت تک </router-link>

            <router-link to="/products/formal" @click="mobileMenuOpen = false">
              پیراهن رسمی
            </router-link>

            <router-link to="/products/formal" @click="mobileMenuOpen = false">
              شلوار پارچه‌ای
            </router-link>
          </div>
        </div>

        <!-- Sport -->

        <div class="mobile-category">
          <button class="mobile-category-btn" @click="mobileSportOpen = !mobileSportOpen">
            <span>ورزشی</span>

            <i :class="mobileSportOpen ? 'bi bi-chevron-up' : 'bi bi-chevron-down'"></i>
          </button>

          <div v-if="mobileSportOpen" class="mobile-submenu">
            <router-link to="/products/sport" @click="mobileMenuOpen = false">
              همه محصولات ورزشی
            </router-link>

            <router-link to="/products/sport" @click="mobileMenuOpen = false">
              تیشرت ورزشی
            </router-link>

            <router-link to="/products/sport" @click="mobileMenuOpen = false">
              هودی و سویشرت
            </router-link>

            <router-link to="/products/sport" @click="mobileMenuOpen = false">
              شلوار ورزشی
            </router-link>

            <router-link to="/products/sport" @click="mobileMenuOpen = false">
              شلوارک ورزشی
            </router-link>
          </div>
        </div>
      </div>
    </header>
  </div>
  <nav class="desktop-nav" :class="{ 'nav-hidden': navHidden }">
    <router-link to="/" class="nav-link" exact-active-class="active"> صفحه اصلی </router-link>

    <!-- ساده -->

    <div class="mega-parent">
      <router-link to="/products/simple" class="nav-link" exact-active-class="active">
        ساده
      </router-link>

      <div class="mega-menu">
        <div class="mega-content">
          <div class="mega-column">
            <h6>انواع لباس</h6>

            <router-link to="/products/simple"> تیشرت </router-link>

            <router-link to="/products/simple"> پیراهن </router-link>

            <router-link to="/products/simple"> پولوشرت </router-link>

            <router-link to="/products/simple"> هودی و سویشرت </router-link>
          </div>

          <div class="mega-column">
            <h6>استایل</h6>

            <router-link to="/products/simple"> روزمره </router-link>

            <router-link to="/products/simple"> کژوال </router-link>

            <router-link to="/products/simple"> مینیمال </router-link>

            <router-link to="/products/simple"> پاییزه و زمستانه </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- شیک و مجلسی -->

    <div class="mega-parent">
      <router-link to="/products/formal" class="nav-link" exact-active-class="active">
        شیک و مجلسی
      </router-link>

      <div class="mega-menu">
        <div class="mega-content">
          <div class="mega-column">
            <h6>لباس‌های رسمی</h6>

            <router-link to="/products/formal"> کت و شلوار </router-link>

            <router-link to="/products/formal"> کت تک </router-link>

            <router-link to="/products/formal"> پیراهن رسمی </router-link>

            <router-link to="/products/formal"> شلوار پارچه‌ای </router-link>
          </div>

          <div class="mega-column">
            <h6>مناسب برای</h6>

            <router-link to="/products/formal"> استایل اداری </router-link>

            <router-link to="/products/formal"> مراسم و مهمانی </router-link>

            <router-link to="/products/formal"> استایل کلاسیک </router-link>

            <router-link to="/products/formal"> استایل نیمه‌رسمی </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- ورزشی -->

    <div class="mega-parent">
      <router-link to="/products/sport" class="nav-link" exact-active-class="active">
        ورزشی
      </router-link>

      <div class="mega-menu">
        <div class="mega-content">
          <div class="mega-column">
            <h6>لباس‌های ورزشی</h6>

            <router-link to="/products/sport"> تیشرت ورزشی </router-link>

            <router-link to="/products/sport"> هودی و سویشرت </router-link>

            <router-link to="/products/sport"> شلوار ورزشی </router-link>

            <router-link to="/products/sport"> شلوارک ورزشی </router-link>
          </div>

          <div class="mega-column">
            <h6>استایل ورزشی</h6>

            <router-link to="/products/sport"> استایل باشگاهی </router-link>

            <router-link to="/products/sport"> استایل دویدن </router-link>

            <router-link to="/products/sport"> استایل روزمره اسپرت </router-link>

            <router-link to="/products/sport"> لباس‌های راحتی </router-link>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from "vue";

import { useRouter } from "vue-router";

import { useUserStore } from "./store/userStore";
import { useCartStore } from "./store/cartStore";
import { useFavoritesStore } from "./store/favoritesStore";

const router = useRouter();

const userStore = useUserStore();
const cartStore = useCartStore();
const favoritesStore = useFavoritesStore();

const isLoggedIn = computed(() => {
  return userStore.isLoggedIn();
});

/* Search */

const searchText = ref("");

function handleSearch() {
  const query = searchText.value.trim();

  if (!query) return;

  router.push({
    path: "/products/search",
    query: {
      q: query,
    },
  });

  mobileMenuOpen.value = false;
}

/* Mobile Menu */

const mobileMenuOpen = ref(false);

const mobileSimpleOpen = ref(false);
const mobileFormalOpen = ref(false);
const mobileSportOpen = ref(false);
/* Hide header elements on scroll down, show on scroll up */

const navHidden = ref(false);
let lastScrollY = 0;

function handleScroll() {
  const currentScrollY = window.scrollY;

  if (currentScrollY <= 10) {
    navHidden.value = false;
  } else if (currentScrollY > lastScrollY + 2) {
    navHidden.value = true;
  } else if (currentScrollY < lastScrollY - 2) {
    navHidden.value = false;
  }

  lastScrollY = currentScrollY;
}

onMounted(() => {
  lastScrollY = window.scrollY;
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style scoped>
/* ========================= */
/* Header */
/* ========================= */

.site-header {
  position: sticky;
  top: -53px;
  z-index: 1000;
}
.header {
  width: 100%;
  background: #fff;
}

/* ========================= */
/* Top Bar */
/* ========================= */
.top-bar {
  font-size: 13px;
  letter-spacing: 0.2px;

  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

/* ========================= */
/* Main Header */
/* ========================= */

.header-main {
  min-height: 105px;

  display: grid;

  grid-template-columns:
    1fr
    minmax(260px, 380px)
    1fr;

  align-items: center;

  gap: 35px;

  padding: 0 45px;

  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.mobile-top-row {
  display: contents;
}

.mobile-action-text {
  display: none;
}

.mobile-menu-btn {
  display: none;
  border: none;
  background: transparent;
  color: #111;
  font-size: 24px;
  padding: 5px;
  cursor: pointer;
  line-height: 1;
}
/* Logo */

.header-logo {
  display: flex;
  justify-content: flex-start;
}

.logo {
  color: #111;

  text-decoration: none;

  font-size: 29px;

  font-weight: 800;

  letter-spacing: 5px;
}

/* ========================= */
/* Search */
/* ========================= */

.search-box {
  height: 45px;

  display: flex;
  align-items: center;

  border: 1px solid #dcdcdc;

  border-radius: 12px;

  padding: 0 14px;

  background: #fafafa;

  transition: 0.25s ease;
}

.search-box:focus-within {
  border-color: #111;

  background: #fff;

  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
}

.search-box i {
  font-size: 18px;

  color: #666;
}

.search-box input {
  width: 100%;

  border: none;
  outline: none;

  background: transparent;

  margin-right: 10px;

  font-family: inherit;

  font-size: 13px;

  direction: rtl;
}

.search-box input::placeholder {
  color: #999;
}

/* ========================= */
/* Actions */
/* ========================= */

.header-actions {
  display: flex;

  justify-content: flex-end;

  align-items: center;

  gap: 22px;
}

.header-icon {
  position: relative;

  color: #111;

  text-decoration: none;

  font-size: 22px;

  transition: 0.25s ease;
}

.header-icon:hover {
  color: #555;

  transform: translateY(-2px);
}

.icon-badge {
  position: absolute;

  top: -8px;
  right: -10px;

  min-width: 18px;
  height: 18px;

  display: flex;

  align-items: center;
  justify-content: center;

  background: #111;

  color: #fff;

  border-radius: 50%;

  font-size: 10px;
}

.login-link {
  color: #111;

  text-decoration: none;

  font-size: 14px;

  white-space: nowrap;
}

.login-link:hover {
  text-decoration: underline;
}

.user-link {
  display: flex;

  align-items: center;

  gap: 7px;

  color: #111;

  text-decoration: none;

  font-size: 14px;
}

/* ========================= */
/* Desktop Navigation */
/* ========================= */

.desktop-nav {
  position: sticky;
  top: 80px;
  z-index: 999;

  min-height: 58px;

  display: flex;
  justify-content: center;
  align-items: center;

  gap: 38px;

  border-top: 1px solid #f1f1f1;
  background: #fff;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);

  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}
.desktop-nav.nav-hidden {
  transform: translateY(-100%);
  opacity: 0;
  pointer-events: none;
}

.nav-link {
  position: relative;

  color: #222;

  text-decoration: none;

  font-size: 15px;

  font-weight: 500;

  padding: 10px 2px;

  transition: 0.25s ease;
}

.nav-link:hover {
  color: #000;
}

.nav-link::after {
  content: "";

  position: absolute;

  right: 0;

  bottom: 2px;

  width: 0;

  height: 2px;

  background: #111;

  transition: width 0.3s ease;
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

/* ========================= */
/* Mega Menu */
/* ========================= */

.mega-parent {
  position: relative;
}

/* Invisible bridge */

.mega-parent::before {
  content: "";

  position: absolute;

  top: 100%;

  right: 0;

  width: 100%;

  height: 25px;
}

/* Menu */

.mega-menu {
  position: absolute;

  top: calc(100% + 20px);

  right: 50%;

  transform: translateX(50%) translateY(8px);

  width: 650px;

  background: #fff;

  border: 1px solid #e8e8e8;

  border-radius: 18px;

  padding: 28px 32px;

  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.1);

  opacity: 0;

  visibility: hidden;

  pointer-events: none;

  transition:
    opacity 0.25s ease,
    transform 0.25s ease,
    visibility 0.25s ease;

  z-index: 2000;
}

.mega-parent:hover .mega-menu {
  opacity: 1;

  visibility: visible;

  pointer-events: auto;

  transform: translateX(50%) translateY(0);
}

.mega-content {
  display: grid;

  grid-template-columns: 1fr 1fr;

  gap: 50px;
}

.mega-column {
  display: flex;

  flex-direction: column;

  gap: 13px;
}

.mega-column h6 {
  position: relative;

  margin: 0 0 8px;

  padding-bottom: 12px;

  font-size: 14px;

  font-weight: 700;

  color: #111;
}

.mega-column h6::after {
  content: "";

  position: absolute;

  right: 0;
  bottom: 0;

  width: 28px;
  height: 2px;

  background: #111;

  border-radius: 10px;
}

.mega-column a {
  display: flex;

  align-items: center;

  color: #777;

  text-decoration: none;

  font-size: 13px;

  transition: 0.2s ease;
}

.mega-column a::before {
  content: "←";

  opacity: 0;

  margin-left: 0;

  transition: 0.2s ease;
}

.mega-column a:hover {
  color: #111;

  transform: translateX(-5px);
}

.mega-column a:hover::before {
  opacity: 1;

  margin-left: 7px;
}

/* ========================= */
/* Mobile Button */
/* ========================= */

.mobile-menu-btn {
  display: none;
}

/* ========================= */
/* Mobile Menu */
/* ========================= */

.mobile-menu {
  display: none;
}

/* Mobile Search */

.mobile-search {
  display: flex;

  align-items: center;

  height: 44px;

  border: 1px solid #ddd;

  border-radius: 10px;

  padding: 0 13px;

  margin-bottom: 12px;
}

.mobile-search i {
  color: #777;
}

.mobile-search input {
  width: 100%;

  border: none;

  outline: none;

  background: transparent;

  margin-right: 10px;

  font-family: inherit;

  font-size: 13px;

  direction: rtl;
}

/* Mobile Links */

.mobile-link {
  display: block;

  padding: 15px 0;

  color: #111;

  text-decoration: none;

  font-size: 15px;
}

.mobile-category-btn {
  width: 100%;

  display: flex;

  align-items: center;

  justify-content: space-between;

  border: none;

  background: transparent;

  padding: 15px 0;

  color: #111;

  font-family: inherit;

  font-size: 15px;

  cursor: pointer;
}

.mobile-submenu {
  display: flex;

  flex-direction: column;

  gap: 13px;

  padding: 5px 15px 12px;

  border-right: 1px solid #eee;
}

.mobile-submenu a {
  color: #777;

  text-decoration: none;

  font-size: 13px;

  transition: 0.2s;
}

.mobile-submenu a:hover {
  color: #111;
}

.mobile-divider {
  height: 1px;

  background: #eee;

  margin: 8px 0;
}

.mobile-action {
  display: flex;

  align-items: center;

  gap: 12px;

  padding: 14px 0;

  color: #222;

  text-decoration: none;

  font-size: 14px;
}

.mobile-action i {
  font-size: 19px;
}

/* ========================= */
/* Tablet */
/* ========================= */

@media (max-width: 991px) {
  .header-main {
    padding: 0 25px;

    grid-template-columns:
      1fr
      minmax(220px, 300px)
      1fr;

    gap: 20px;
  }

  .desktop-nav {
    gap: 25px;
  }

  .mega-menu {
    width: 550px;
  }
}

/* ========================= */
/* Mobile */
/* ========================= */

@media (max-width: 767px) {
  .header-actions {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    width: 90%;
    max-width: 400px;
    padding: 8px 12px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    box-shadow:
      0 8px 32px rgba(0, 0, 0, 0.12),
      0 2px 8px rgba(0, 0, 0, 0.08);
    border-radius: 24px;
    border: 1px solid rgba(255, 255, 255, 0.5);
    z-index: 1050;
    display: flex;
    gap: 8px;
    justify-content: space-between;
    align-items: center;
  }

  .header-icon,
  .login-link,
  .user-link {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    font-size: 18px;
    color: #444;
    text-decoration: none;
    background: #f1f3f5;
    padding: 10px 0;
    border-radius: 16px;
    transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    overflow: hidden;
    border: 1px solid transparent;
  }

  .header-icon:hover,
  .login-link:hover,
  .user-link:hover {
    background: #e9ecef;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    color: #111;
    border-color: #dee2e6;
  }

  .header-icon:active,
  .login-link:active,
  .user-link:active {
    transform: translateY(1px) scale(0.96);
    box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.05);
    background: #dee2e6;
  }

  .header-icon:hover,
  .login-link:hover,
  .user-link:hover {
    background: #e9ecef;
  }

  .header-icon i,
  .login-link i,
  .user-link i {
    font-size: 20px;
  }

  .login-link,
  .user-link {
    font-size: 12px;
    line-height: 1.2;
  }

  .user-link span {
    font-size: 11px;
  }

  .header-icon .mobile-action-text {
    display: block;
    font-size: 11px;
    font-weight: 500;
    color: #555;
    margin-top: 0;
  }

  .icon-badge {
    top: -2px;
    right: calc(50% - 18px);
  }
  .header-main {
    display: flex;
    flex-direction: column;
    padding: 0;
    min-height: auto;
    margin-top: 30px;
  }

  .header-main {
    position: relative;
  }

  .mobile-menu-btn {
    display: block;
    position: absolute;
    top: 18px;
    right: 18px;
    z-index: 10;
  }

  .header-logo {
    padding-top: 15px;
    display: flex;
    justify-content: center;
    width: 100%;
  }

  .logo {
    font-size: 23px;
    letter-spacing: 4px;
  }

  .search-box {
    display: flex;
    width: calc(100% - 36px);
    margin: 10px 18px;
    height: 40px;
    border-radius: 10px;
    padding: 0 10px;
  }
  .search-box input {
    font-size: 12px;
  }

  .header-icon,
  .login-link,
  .user-link {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    font-size: 18px;
  }

  .login-link,
  .user-link {
    font-size: 12px;
    line-height: 1.4;
    white-space: normal;
    text-align: center;
  }
  .user-link span {
    font-size: 11px;
  }

  .header-actions > * {
    flex: 1;
  }

  .desktop-nav {
    display: none;
  }

  .mobile-menu {
    display: block;
    background: #fff;
    padding: 12px 22px 25px;
    border-top: 1px solid #eee;
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.07);
  }

  .top-bar {
    font-size: 11px;
  }

  .top-bar.banner-hidden {
    opacity: 0;
    height: 0;
    padding: 0 !important;
    margin: 0;
    overflow: hidden;
    transform: translateY(-100%);
  }
  .header-actions {
    bottom: calc(16px + env(safe-area-inset-bottom));
    width: calc(100% - 32px);
    max-width: 420px;
    padding: 8px;
    gap: 8px;
    background: rgba(255, 255, 255, 0.92);
    border: 1px solid rgba(0, 0, 0, 0.06);
    border-radius: 26px;
  }

  .header-icon,
  .login-link,
  .user-link {
    min-height: 58px;
    padding: 8px 4px;
    gap: 5px;
    background: transparent;
    border: none;
    border-radius: 18px;
    color: #6b7280;
    overflow: visible;
  }

  .header-icon i,
  .user-link i {
    font-size: 22px;
    line-height: 1;
  }

  .header-icon .mobile-action-text,
  .login-link,
  .user-link span {
    font-size: 11px;
    font-weight: 600;
    color: inherit;
  }

  .header-icon:hover,
  .login-link:hover,
  .user-link:hover {
    transform: none;
    box-shadow: none;
    background: #f1f3f5;
    border: none;
  }

  .header-icon:active,
  .login-link:active,
  .user-link:active {
    transform: scale(0.94);
    background: #e5e7eb;
    box-shadow: none;
  }

  /* Active page: stays until the user leaves that page */
  .header-icon.active,
  .login-link.active,
  .user-link.active {
    background: #111;
    color: #fff;
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.22);
  }

  .header-icon.active:hover,
  .login-link.active:hover,
  .user-link.active:hover {
    background: #111;
    color: #fff;
  }

  .icon-badge {
    top: -6px;
    right: calc(50% - 22px);
    min-width: 18px;
    height: 18px;
    background: #e11d48;
    border: 2px solid #fff;
    font-size: 10px;
    font-weight: 700;
  }
  :global(body) {
    padding-bottom: 110px;
  }
}

/* ========================= */
/* Small Mobile */
/* ========================= */

@media (max-width: 400px) {
  .mobile-top-row {
    padding: 10px 14px;
    gap: 8px;
  }

  .logo {
    font-size: 20px;
  }

  .search-box {
    height: 36px;
  }
  .search-box input {
    font-size: 11px;
  }

  .header-actions {
    padding: 8px 14px 10px;
  }

  .mobile-menu {
    padding-left: 18px;
    padding-right: 18px;
  }
}
@media (min-width: 768px) {
  .header-actions {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 10px;
  }

  .header-icon {
    position: relative;
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: #f4f4f5;
    color: #111;
    font-size: 19px;
    text-decoration: none;
    transition: 0.2s ease;
  }

  .header-icon:hover,
  .header-icon.active {
    background: #111;
    color: #fff;
  }

  .icon-badge {
    position: absolute;
    top: -4px;
    right: -4px;
    min-width: 18px;
    height: 18px;
    padding: 0 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #e11d48;
    color: #fff;
    border: 2px solid #fff;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 700;
  }

  .login-link,
  .user-link {
    height: 44px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 0 18px;
    margin-right: 6px;
    border-radius: 999px;
    background: #111;
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
    transition: 0.2s ease;
  }

  .login-link i,
  .user-link i {
    font-size: 16px;
  }

  .login-link:hover,
  .user-link:hover,
  .login-link.active,
  .user-link.active {
    background: #333;
    color: #fff;
  }
}
</style>
