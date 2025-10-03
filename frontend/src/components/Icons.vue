<template>
  <section class="py-5">
    <div class="container">
      <!-- Swiper Slider -->
      <Swiper
        :modules="[Autoplay, Navigation]"
        :slides-per-view="2"
        :space-between="30"
        :loop="true"
        :autoplay="{ delay: 2000, disableOnInteraction: false }"
        :breakpoints="{
          576: { slidesPerView: 3, spaceBetween: 20 },
          768: { slidesPerView: 4, spaceBetween: 30 },
          992: { slidesPerView: 5, spaceBetween: 30 }
        }"
        navigation
        class="logoSwiper"
      >
        <SwiperSlide v-for="(logo, index) in logos" :key="index">
          <div class="elementor-logo text-center">
            <img
              :src="logo"
              width="169"
              height="64"
              class="img-fluid"
              alt="Client Logo"
            />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>

<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";



const logos = [
  "https://alone7.beplusthemes.com/wp-content/uploads/2020/10/pmr-logo-1.png",
  "https://alone7.beplusthemes.com/wp-content/uploads/2020/10/pmr-logo-2.png",
  "https://alone7.beplusthemes.com/wp-content/uploads/2020/10/pmr-logo-3.png",
  "https://alone7.beplusthemes.com/wp-content/uploads/2020/10/pmr-logo-4.png",
  "https://alone7.beplusthemes.com/wp-content/uploads/2021/06/pmr-logo-5-1.png"
];
</script>

<style scoped>
.logoSwiper {
  width: 100%;
  padding: 20px 0;
}
.elementor-logo img {
  max-width: 100%;
  height: auto;
  filter: grayscale(100%);
  transition: filter 0.3s ease-in-out;
}
.elementor-logo img:hover {
  filter: grayscale(0%);
}
</style>
