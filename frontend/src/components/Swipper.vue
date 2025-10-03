<template>
    <section class="hero-section position-relative">
    <div class="container-fluid p-0">
      <div
        id="heroCarousel"
        class="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="5000"
      >
        <div class="carousel-inner">
          <div
            class="carousel-item"
            v-for="(slide, index) in slides"
            :key="index"
            :class="{ active: index === 0 }"
          >
            <div
              class="d-block w-100 hero-slide"
              :style="{ backgroundImage: 'url(' + slide + ')' }"
            ></div>
          </div>
        </div>

        <!-- Controls -->
        <button
          class="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span class="carousel-control-prev-icon"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button
          class="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span class="carousel-control-next-icon"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>

      <!-- Overlay Text -->
      <div
        class="overlay-text position-absolute top-50 start-0 translate-middle-y text-white p-4 p-md-5"
      >
        <h3 class="fw-bold text-black">No One Has Ever Become Poor By Giving! Donate Food for Life</h3>
        <h2 class="display-5 fw-bold text-black">We Help all Needy Peoples</h2>
        <p class="lead text-black">
          <strong>Education for All, A Healthy Planet, Empowered Women:</strong>
          Building a World Where Everyone Can Build a Brighter Tomorrow. Donate Today!
        </p>
        <a href="#" class="btn btn-success btn-lg me-2">Contact Us</a>
        <a href="#" class="btn btn-primary btn-lg">Donate Now</a>
      </div>
    </div>
  </section>
</template>
<script>
export default {
  data() {
    return {
      slides: [
        "https://shrimatianitadevifoundation.org/wp-content/uploads/2025/08/ngo-for-food-donation.webp",
        "https://shrimatianitadevifoundation.org/wp-content/uploads/2025/08/Copy-of-Copy-of-Copy-of-Copy-of-Untitled-1080-x-2000-px.webp",
        "https://shrimatianitadevifoundation.org/wp-content/uploads/2025/08/ngo-for-food-donations.webp"
      ]
    };
  }
};
</script>

<style scoped>
html body{
  overflow: hidden;
}
.hero-section {
  width: 100%;
  position: relative;
}

.hero-slide {
  height: 80vh;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.overlay-text {
  max-width: 600px;
}
</style>
