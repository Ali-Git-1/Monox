<script setup lang="ts">
const features = [
  { icon: "bi bi-truck", title: "ارسال رایگان", text: "برای سفارش‌های بالای ۲ میلیون تومان" },
  {
    icon: "bi bi-gem",
    title: "کیفیت بالا",
    text: "پارچه‌هایی که بعد از شستن فرم خود را حفظ می‌کنند",
  },
  { icon: "bi bi-stars", title: "استایل روزانه", text: "طراحی ساده و مینیمال برای هر روز هفته" },
];
</script>

<template>
  <section class="newsletter">
    <div class="newsletter-content">
      <span class="tag">MONOX</span>

      <h2>مونوکس، سبک تو، بدون حاشیه</h2>

      <p>
          مونوکس یعنی لباسی که هر روز می‌پوشی و باز هم دوستش داری. برش‌های تمیز،
        رنگ‌های آرام و کیفیتی که وقت انتخاب کردن ارزشش را دارد.
      </p>

      <ul class="feature-list">
        <li v-for="item in features" :key="item.title" class="feature-card">
          <i :class="item.icon"></i>
          <div>
            <strong>{{ item.title }}</strong>
            <span>{{ item.text }}</span>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.newsletter {
  margin: 100px 40px;
  border-radius: 30px;
  overflow: hidden;
  background: linear-gradient(135deg, #111, #2f2f2f);
  padding: 70px 40px;
  position: relative;
}

.newsletter::before,
.newsletter::after {
  content: "";
  position: absolute;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 50%;
}

.newsletter::before {
  width: 250px;
  height: 250px;
  top: -80px;
  left: -80px;
}

.newsletter::after {
  width: 180px;
  height: 180px;
  bottom: -60px;
  right: -60px;
}

.newsletter-content {
  position: relative;
  z-index: 2;
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  color: #fff;
}

.tag {
  display: inline-block;
  background: #fff;
  color: #111;
  padding: 8px 20px;
  border-radius: 30px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 3px;
  margin-bottom: 20px;
}

.newsletter-content h2 {
  font-size: 38px;
  font-weight: 800;
  margin-bottom: 15px;
}

.newsletter-content > p {
  color: #ccc;
  line-height: 2;
  max-width: 640px;
  margin: 0 auto 40px;
}

.feature-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.feature-card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  text-align: right;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 22px;
  transition:
    transform 0.3s ease,
    background 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.1);
}

.feature-card i {
  font-size: 24px;
  color: #22c55e;
  flex-shrink: 0;
}

.feature-card strong {
  display: block;
  font-size: 16px;
  margin-bottom: 6px;
}

.feature-card span {
  display: block;
  font-size: 13px;
  color: #bbb;
  line-height: 1.8;
}

@media (max-width: 991.98px) {
  .newsletter {
    margin: 80px 30px;
    padding: 60px 30px;
  }

  .newsletter-content h2 {
    font-size: 32px;
  }
}

@media (max-width: 767.98px) {
  .newsletter {
    margin: 60px 16px;
    padding: 50px 20px;
  }

  .newsletter-content h2 {
    font-size: 26px;
    line-height: 1.6;
  }

  .newsletter-content > p {
    font-size: 14px;
    line-height: 1.9;
    margin-bottom: 28px;
  }

  .feature-list {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}

@media (max-width: 480px) {
  .newsletter {
    padding: 40px 16px;
  }

  .newsletter-content h2 {
    font-size: 22px;
  }
}
</style>
