<template>
  <div class="topbar bg-black">
    <div class="container py-2 d-flex flex-column flex-md-row justify-content-between align-items-center">
      
      <!-- Left Side -->
      <div class="d-flex flex-column flex-md-row align-items-center gap-2 gap-md-4">
        <span class="d-flex align-items-center text-white fw-bold">
          <i class="bi bi-telephone-fill me-2 text-warning"></i>
          +91 9560772533
        </span>
        <span class="d-flex align-items-center text-white fw-bold">
          <i class="bi bi-envelope-fill me-2 text-warning"></i>
          shrimatianitadevi.foundation16@gmail.com
        </span>
      </div>

      <!-- Right Side -->
      <div class="mt-2 mt-md-0 d-flex gap-2">
        <router-link to="/donations" class="btn btn-warning fw-bold text-uppercase">
          <i class="bi bi-eye me-1"></i>All Donations
        </router-link>
        <button class="btn btn-success fw-bold text-uppercase">
          Donate Now
        </button>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: "TopBar",
};
</script>

<style scoped>
.topbar {
  font-size: 0.9rem;
}
</style>
