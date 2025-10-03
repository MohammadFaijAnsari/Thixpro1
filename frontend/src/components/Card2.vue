<template>
  <section
    class="bg-warning-subtle container py-5 bg-lightgreen position-relative mx-auto"
    style="max-width: 1000px; margin-top: -40px; z-index: 10px;"
  >
    <div class="row align-items-center">
      <!-- Left Column: Text Content -->
      <div class="col-12 col-md-6 pe-md-5">
        <!-- Optional Title as Button -->
        <button class="fw-bold mb-3 btn btn-primary">
          Every donation is a gift of hope
        </button>
        <h2 class="display-6 mb-3">
          Your Food donation <span style="color:#FFEE00">can change</span> the
          lives of many people
        </h2>

        <p class="mb-3">
          Our food donation NGO helps every needy person with full honesty and
          heart. Donate to Create a Better World!
        </p>

        <!-- Desktop Button -->
        <div class="d-none d-md-block">
          <a href="#" class="btn btn-primary btn-lg">Donate Now</a>
        </div>

        <!-- Mobile Button -->
        <div class="d-block d-md-none mt-3">
          <a href="#" class="btn btn-primary btn-lg w-100">Donate Now</a>
        </div>
        <br />
      </div>

      <div class="col-12 col-md-6 animate__animated animate__fadeIn">
        <div class="position-relative">
          <img
            :src="donationImage"
            alt="Donate food and distributing wheat grains in food donation"
            class="img-fluid rounded shadow"
          />
          <!-- Hotspot Label (custom positioning) -->
          <div
            class="position-absolute bg-success text-white px-2 py-1 rounded"
            style="left: 6%; top: 92%; transform: translateY(-100%); font-size: 0.9rem;"
          >
            Give Love, Take Love
          </div>
        </div>
      </div>
    </div>
  </section>
  <br /><br />
</template>

<script>
export default {
  name: "DonationBanner",
  data() {
    return {
      donationImage:
        "https://shrimatianitadevifoundation.org/wp-content/uploads/2025/03/donate-food.jpg",
    };
  },
};
</script>

<style scoped>
@import "https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css";

img {
  max-width: 100%;
  height: auto;
}

.bg-warning-subtle {
  background-color: rgb(40, 175, 69) !important;
}

.btn {
  background-color: rgb(24, 94, 180);
}
</style>
