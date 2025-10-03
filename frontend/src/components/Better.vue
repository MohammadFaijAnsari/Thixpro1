<template>
  <div
    class="donation-section d-flex flex-wrap p-4 shadow-lg position-relative"
  >
    <!-- Left Column -->
    <div
      class="col-12 col-md-6 d-flex flex-column justify-content-center text-white"
      :data-id="'4859291'"
      :data-element_type="'column'"
      :data-settings="{ animation: 'fadeIn' }"
    >
      <div
        class="widget-wrap text-center  bg-opacity-50 p-4 rounded mt-5 mt-md-0"
      >
        <h3 class="mb-3">Building a Better World</h3>
        <h2 class="mb-3">
          Some People <span class="text-warning fw-semibold">Need Help</span> And
          We Give It!
        </h2>
        <p class="fs-5 text-light">
          Ngo for Food Donation Deserves a Helping Hand. Your Support Creates a
          Brighter Future for Those in Need. Every Contribution Makes a
          Difference.
        </p>
      </div>
    </div>
    <!-- Right Column -->
    <div
      class="col-12 col-md-6 d-flex align-items-center justify-content-center"
      :data-id="'46600bb'"
      :data-element_type="'column'"
      :data-settings="{ animation: 'none', animation_mobile: 'fadeInUp' }"
    >
      <a
        href="#"
        class="btn btn-success px-5 py-3 fs-4"
      >
        Donate Now
      </a>
    </div>
  </div>
  <!-- <br /> -->
</template>

<script>
export default {
  name: "DonationSection",
};
</script>

<style scoped>
.donation-section { 
  width: 100%;
  min-height: 480px;
  background-image: url('https://shrimatianitadevifoundation.org/wp-content/uploads/2024/05/hed-15.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  overflow: hidden;
}

.donation-section::before {
  content: "";
  position: absolute;
  inset: 0;
  background-color: rgba(63, 103, 232, 0.35);
  backdrop-filter: blur(1px);
  -webkit-backdrop-filter: blur(2px);
  }

.donation-section > div {
  position: relative;
  z-index: 1;
}

@media (max-width: 767.98px) {
  .donation-section {
    min-height: auto;
    padding: 2rem 1rem;
  }
}
</style>
