<template>
  <section
    class="py-5 position-relative "
    style="background-image: url('https://shrimatianitadevifoundation.org/wp-content/uploads/2024/05/Untitled-design-48.png'); background-size: cover; background-position: center;"
  >
    <div class="container">
      <!-- Heading -->
      <div class="text-center mb-5 animate__animated animate__fadeInDown">
        <h2>
          Donate Food &amp; Help the Poors on
          <span class="text-success">Shrimati Anita Devi Foundation NGO</span>
        </h2>
      </div>
      <!-- Content Row -->
      <div class="row g-4 align-items-center">
        <!-- Left Column (Stats) -->
        <div class="col-12 col-md-6 animate__animated animate__fadeInLeft">
          <div class="text-center">
            <div class="mb-4">
              <h3 class="display-6 fw-bold">{{ counters.teamMembers }}+</h3>
              <p>Team Members</p>
            </div>
            <div class="mb-4">
              <h3 class="display-6 fw-bold">{{ counters.awards }}+</h3>
              <p>Winning Awards</p>
            </div>
            <div class="mb-4">
              <h3 class="display-6 fw-bold">{{ counters.experience }}+</h3>
              <p>Years Experienced</p>
            </div>
            <div class="mb-4">
              <h3 class="display-6 fw-bold">{{ counters.projects }}+</h3>
              <p>Projects Done</p>
            </div>
          </div>
        </div>
        <!-- Right Column (Text Content) -->
        <div class="col-12 col-md-6 animate__animated animate__fadeInRight">
          <p class="mb-3">
            You can make a <strong>big difference to their lives</strong>!
            Empower them to live healthier, stronger and better life.
          </p>

          <h2 class="h4 mb-3">
            Join Us in Building a World Where Everyone Can Build a Brighter Tomorrow
          </h2>

          <p class="mb-2 text-warning fw-semibold">
            Education, Environment, Equality:
          </p>
          <p>
            These are the building blocks for a better world, and Shrimati Anita Devi Foundation is working to make them stronger.
            We provide educational opportunities, protect our planet, and empower women.
          </p>
          <p class="mb-2 text-warning fw-semibold">
            Every Bit Counts:
          </p>
          <p>
            Your donation, no matter the size, helps us create a wave of positive change. Donate food today and be part of the solution!
          </p>

          <div class="mt-4">
            <a href="#donateform3" class="btn btn-success btn-lg text-uppercase">Donate Now</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'DonationSection',
  data() {
    return {
      counters: {
        teamMembers: 347,
        awards: 85,
        experience: 30,
        projects: 2345,
      },
    };
  },
};
</script>

<style scoped>
@import "https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css";
</style>
