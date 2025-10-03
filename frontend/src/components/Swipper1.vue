<template>
  <section class="py-5 bg-light">
    <div class="container">
      <!-- Section Header -->
      <div class="text-center mb-4">
        <h2 class="fw-bold text-primary">Our Focus Area</h2>
        <p class="text-secondary">Let's build a brighter future - donate today!</p>
      </div>
      <!-- Swiper Carousel -->
      <Swiper
        :modules="[Navigation]"
        :slides-per-view="1"
        :space-between="30"
        :navigation="true"
        :breakpoints="{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 }
        }"
        class="position-relative"
      >
        <!-- Slides -->
        <SwiperSlide
          v-for="(card, index) in cards"
          :key="index"
        >
          <div
            class="card text-white shadow-sm overflow-hidden"
              :style="{
                    backgroundImage: `url(${card.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    height: '350px' 
                }"
            >
            <div class="card-body bg-dark bg-opacity-75 d-flex flex-column justify-content-end h-               100">
              <h4 class="fw-bold">{{ card.title }}</h4>
              <div class="d-flex justify-content-between text-warning fw-bold mt-2">
                <div>
                  ₹{{ card.raised.toLocaleString() }}
                  <small class="d-block text-light fw-normal">GOAL RAISED</small>
                </div>
                <div>
                  ₹{{ card.goal.toLocaleString() }}
                  <small class="d-block text-light fw-normal">DONATION GOAL</small>
                </div>
              </div>
              <div class="progress mt-3" style="height: 20px;">
                <div
                  class="progress-bar bg-success"
                  role="progressbar"
                  :style="{ width: progressPercent(card) + '%' }"
                  :aria-valuenow="progressPercent(card)"
                  aria-valuemin="0"
                  aria-valuemax="100"
                ></div>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  </section>
</template>
<script>
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'bootstrap-icons/font/bootstrap-icons.css'; 

export default {
  components: {
    Swiper,
    SwiperSlide
  },
  setup() {
    return {
      Navigation
    };
  },
  data() {
    return {
      cards: [
        {
          title: 'Empowering Women',
          raised: 0,
          goal: 50000,
          image:
            'https://shrimatianitadevifoundation.org/wp-content/uploads/2017/07/getty231612-768x512.jpg'
        },
        {
          title: 'Kids Education',
          raised: 12300,
          goal: 75000,
          image:
            'https://shrimatianitadevifoundation.org/wp-content/uploads/2017/07/getty231612-768x512.jpg'
        },
        {
          title: 'Healthy Environment',
          raised: 8530,
          goal: 45000,
          image:
            'https://shrimatianitadevifoundation.org/wp-content/uploads/2017/07/getty231612-768x512.jpg'
        },
        {
          title: 'More Support',
          raised: 20000,
          goal: 60000,
          image:
            'https://shrimatianitadevifoundation.org/wp-content/uploads/2017/07/getty231612-768x512.jpg'
        },
        {
          title: 'More Support',
          raised: 20000,
          goal: 60000,
          image:
            'https://shrimatianitadevifoundation.org/wp-content/uploads/2017/07/getty231612-768x512.jpg'
        }
      ]
    };
  },
  methods: {
    progressPercent(card) {
      if (!card.goal) return 0;
      return Math.min(Math.round((card.raised / card.goal) * 100), 100);
    }
  }
};
</script>
