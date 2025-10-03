<template>
  <section class="py-5">
    <div class="container">
      <Swiper
        :modules="[Navigation, Pagination, Autoplay]"
        :slides-per-view="2"
        :space-between="15"
        :loop="true"
        :autoplay="{ delay: 2500, disableOnInteraction: false }"
        :pagination="{ clickable: true }"
        :navigation="true"
        :breakpoints="{
          768: { slidesPerView: 4, spaceBetween: 30 },
          992: { slidesPerView: 5, spaceBetween: 30 }
        }"
        class="mySwiper"
      >
        <SwiperSlide v-for="(image, index) in images" :key="index">
          <div class="elementor-slide__thumbnail">
            <img
              :src="image"
              class="img-fluid img-responsive rounded-0"
              alt="Image Not Found"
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

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const images = [
  "https://shrimatianitadevifoundation.org/wp-content/uploads/2024/05/hed-13-300x300.png",
  "https://shrimatianitadevifoundation.org/wp-content/uploads/2024/05/hed-11-300x300.png",
  "https://shrimatianitadevifoundation.org/wp-content/uploads/2024/05/hed-16-300x300.png",
  "https://shrimatianitadevifoundation.org/wp-content/uploads/2024/05/hed-12-300x300.png",
  "https://shrimatianitadevifoundation.org/wp-content/uploads/2024/05/hed-8-300x300.png",
  "https://shrimatianitadevifoundation.org/wp-content/uploads/2024/05/hed-9-300x300.png"
];
</script>

<style scoped>
.mySwiper {
  width: 100%;
  padding: 20px 0;
}
.elementor-slide__thumbnail img {
  border-radius: 10px;
  width: 100%;
  height: auto;
}
</style>
