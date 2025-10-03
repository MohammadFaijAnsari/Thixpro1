<template>
  <!-- Header Navbar -->
  <header class="header-navbar bg-light border-bottom">
    <div class="container">
      <nav class="navbar navbar-expand-lg navbar-light p-0">
        <div class="container-fluid p-0 d-flex align-items-center justify-content-between">

          <!-- Logo -->
          <a class="navbar-brand d-flex align-items-center" href="">
            <img
              src="https://shrimatianitadevifoundation.org/wp-content/uploads/2021/06/shrimati-anita-devi-foundation-ngo-food-donation-charity-logo.webp"
              alt="Shrimati Anita Devi Foundation NGO Logo"
              class="img-fluid"
              style="max-height: 50px;"
            />
            
          </a>

          <!-- Hamburger Toggle -->
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>

          <!-- Navbar Links -->
          <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
              <li class="nav-item">
                <a class="nav-link active" href="#">Home</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="">About Us</a>
              </li>

              <!-- Dropdown -->
              <li class="nav-item dropdown">
                <a
                  class="nav-link dropdown-toggle"
                  href="#"
                  id="navbarDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Our Work
                </a>
                <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                  <li><a class="dropdown-item" href="">Importance of poor child education donation for NGO in Delhi</a></li>
                  <li><a class="dropdown-item" href="">Donate Medicine Give Unused Medication Online to Poor</a></li>
                  <li><a class="dropdown-item" href="">Women Empowerment</a></li>
                  <li><a class="dropdown-item" href="">Environment</a></li>
                </ul>
              </li>

              <li class="nav-item">
                <a class="nav-link" href="">Activities</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="">Contact</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="">Account Details</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="">Legal Documents</a>
              </li>
              
            </ul>
          </div>
        </div>
      </nav>
    </div>
  </header>
</template>

<script>

</script>

<style scoped>
.header-navbar {
  font-size: 0.95rem;
}

.navbar-nav .nav-link {
  font-weight: 500;
}

.dropdown-menu {
  background: white;
}
</style>
