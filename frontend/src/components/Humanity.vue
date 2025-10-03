<template>
  <section class="py-5" style="background-color: #63be3a;">
    <div class="container">
      <div class="row align-items-center">
        <!-- Left Column -->
        <div class="col-lg-5 mb-4 mb-lg-0 text-white">
          <h2 class="fw-bold">
            <span style="color: #ffee00">Show</span> Your <br />
            <span class="text-white">Humanity</span>
          </h2>
          <p class="mt-3">
            We are humanity / non-profit / fundraising / NGO organizations.
            Our humanity activities are taken place around the world,
            let contribute to them with us by your hand to be a better life.
          </p>
          <a href="#donateform2" class="btn btn-dark mt-4 fw-bold px-4 py-2">DONATE NOW</a>
        </div>

        <!-- Right Column with Two Independent Swipers -->
        <div class="col-lg-7">
          <!-- First Swiper -->
          <div class="hover-swiper">
            <Swiper
              :modules="[Navigation, Pagination]"
              :slides-per-view="3"
              :space-between="15"
              :loop="true"
              navigation
              pagination
              class="mySwiper"
              :breakpoints="{
                0: { slidesPerView: 1 },
                576: { slidesPerView: 2 },
                992: { slidesPerView: 3 }
              }"
            >
              <SwiperSlide v-for="(image, index) in images" :key="index">
                <img
                  :src="image"
                  alt="Gallery Image"
                  class="img-fluid shadow-sm swiper-image"
                />
              </SwiperSlide>
            </Swiper>
          </div>
          <!-- Second Swiper -->
          <div class="hover-swiper mt-1">
            <Swiper
              :modules="[Navigation, Pagination]"
              :slides-per-view="3"
              :space-between="15"
              :loop="true"
              navigation
              pagination
              class="mySwiper"
              :breakpoints="{
                0: { slidesPerView: 1 },
                576: { slidesPerView: 2 },
                992: { slidesPerView: 3 }
              }"
            >
              <SwiperSlide v-for="(image, index) in images" :key="index">
                <img
                  :src="image"
                  alt="Gallery Image"
                  class="img-fluid shadow-sm swiper-image"
                />
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const images = [
  'https://shrimatianitadevifoundation.org/wp-content/uploads/2024/05/9-300x235.jpg',
  'https://shrimatianitadevifoundation.org/wp-content/uploads/2024/05/8-300x235.jpg',
  'https://shrimatianitadevifoundation.org/wp-content/uploads/2024/05/7-300x235.jpg',
  'https://shrimatianitadevifoundation.org/wp-content/uploads/2024/05/6-2-300x235.jpg',
  'https://shrimatianitadevifoundation.org/wp-content/uploads/2024/05/5-1-300x235.jpg',
  'https://shrimatianitadevifoundation.org/wp-content/uploads/2024/05/4-2-300x235.jpg',
  'https://shrimatianitadevifoundation.org/wp-content/uploads/2024/05/3-2-300x235.jpg',
]
</script>

<style scoped>
h2 {
  font-size: 2.5rem;
  line-height: 1.2;
}

.mySwiper {
  padding: 10px 0;
  position: relative;
}

/* Image Styling */
.swiper-image {
  height: 200px;
  object-fit: cover;
  width: 100%;
}

/* Hide nav arrows by default */
.hover-swiper :deep(.swiper-button-prev),
.hover-swiper :deep(.swiper-button-next) {
  opacity: 0;
  transition: opacity 0.3s ease;
}

/* Show arrows only on hover of that specific swiper */
.hover-swiper:hover :deep(.swiper-button-prev),
.hover-swiper:hover :deep(.swiper-button-next) {
  opacity: 1;
}
</style>
