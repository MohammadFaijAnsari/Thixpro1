<template>
  <div
    id="donateform3"
    class="donation-card-wrapper container position-relative"
    style="margin-top: -40px; z-index: 10;"
  >
    <div class="row overflow-hidden bg-white shadow">
      <!-- Left Column -->
      <div class="col-12 col-md-4 bg-success text-white p-5">
        <h2 class="fw-bold display-6 mb-3">We Need Your Help</h2>
        <p class="mb-4">
          We need orphanage food donation from you. Help us bring happiness to the faces
          of those helpless and needy people.
        </p>
        <div class="mb-3">
          <div class="d-flex justify-content-between">
            <div>
              <small>Raised so far</small>
              <h4 class="fw-bold text-warning mt-1">₹1,20,000</h4>
            </div>
            <div>
              <small>Our Goal</small>
              <h4 class="fw-bold text-warning mt-1">₹5,00,000</h4>
            </div>
          </div>
        </div>
        <div class="progress mt-4" style="height: 20px;">
          <div
            class="progress-bar bg-green"
            role="progressbar"
            :style="{ width: progressPercent + '%' }"
            :aria-valuenow="progressPercent"
            aria-valuemin="0"
            aria-valuemax="100"
          ></div>
        </div>
      </div>

      <!-- Right Column -->
      <div class="col-12 col-md-8 bg-warning-subtle p-5">
        <h6 class="text-primary fw-semibold">Please Select</h6>
        <h3 class="fw-bold text-primary">AMOUNT TO DONATE FOOD</h3>
        <p class="text-primary-emphasis mb-4">Donate today and be a part of making real change</p>

        <!-- Custom Input Field -->
        <div class="input-group mb-4" style="max-width: 200px;">
          <span class="input-group-text bg-success text-white fw-bold">₹</span>
          <input
            type="number"
            class="form-control"
            placeholder="500"
            v-model.number="customAmount"
            :readonly="!isCustom"
          />
        </div>

        <!-- Amount Grid -->
        <div class="row g-3 mb-4">
          <div
            class="col-6 col-sm-4 col-md-3 col-lg-2"
            v-for="amount in amounts"
            :key="amount"
          >
            <button
              @click="selectAmount(amount)"
              :class="[ 'btn w-100 fw-bold', selectedAmount === amount && !isCustom ? 'btn-success text-white' : 'btn-outline-success' ]"
            >
              ₹{{ amount.toLocaleString() }}
            </button>
          </div>

          <!-- Custom Button -->
          <div class="col-6 col-sm-4 col-md-3 col-lg-2">
            <button
              @click="selectCustom"
              :class="[ 'btn w-100 fw-bold', isCustom ? 'btn-success text-white' : 'btn-outline-success' ]"
            >
              Custom
            </button>
          </div>
        </div>

        <!-- Donate Button -->
        <button class="btn btn-success fw-bold px-4 py-2" @click="openDonationForm">
          DONATE NOW
        </button>
      </div>
    </div>

    <!-- Modal Form -->
    <div v-if="showModal" class="modal fade show d-block" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header bg-success text-white">
            <h5 class="modal-title">Donation Form</h5>
            <button type="button" class="btn-close" @click="closeModal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="submitDonation">
              <div class="mb-3">
                <label class="form-label">Name</label>
                <input type="text" v-model="formData.name" class="form-control" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Email</label>
                <input type="email" v-model="formData.email" class="form-control" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Amount (₹)</label>
                <input type="number" v-model.number="formData.amount" class="form-control" readonly />
              </div>
              <div class="mb-3">
                <label class="form-label">Date</label>
                 <input type="date" v-model="formData.donation_date" class="form-control" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Message (Optional)</label>
                <textarea v-model="formData.message" class="form-control" required></textarea>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" @click="closeModal">Cancel</button>
                <button type="submit" class="btn btn-success">Submit Donation</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Backdrop -->
    <div v-if="showModal" class="modal-backdrop fade show"></div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      goal: 500000,
      raised: 120000,
      amounts: [250, 500, 1000, 1500, 2000, 2500, 3000, 5000, 10000, 15000, 20000],
      selectedAmount: 250,
      customAmount: 250,
      isCustom: false,
      showModal: false,
      formData: {
        name: "",
        email: "",
        amount: 0,
        message: "",
        donation_date:""
      }
    };
  },
  computed: {
    progressPercent() {
      return ((this.raised / this.goal) * 100).toFixed(2);
    },
    finalAmount() {
      return this.isCustom && this.customAmount
        ? this.customAmount
        : this.selectedAmount;
    }
  },
  methods: {
    selectAmount(amount) {
      this.selectedAmount = amount;
      this.isCustom = false;
      this.customAmount = amount;
    },
    selectCustom() {
      this.isCustom = true;
      this.selectedAmount = null;
      this.customAmount = null;
    },
    openDonationForm() {
      if (!this.finalAmount || this.finalAmount <= 0) {
        alert("Please enter a valid donation amount.");
        return;
      }
      this.formData.amount = this.finalAmount;
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
    },
    async submitDonation() {
      try {
        const res = await axios.post("http://localhost:3000/api/save", {
          name: this.formData.name,
          email: this.formData.email,
          amount: this.formData.amount,
          message: this.formData.message,
          donation_date:this.formData.donation_date
        });
        if (res.data.success) {
          alert(`Thank you ${this.formData.name} for donating ₹${this.formData.amount}!`);
          this.closeModal();
        } else {
          alert("Error saving donation. Please try again.");
        }
      } catch (error) {
        console.error(error);
        alert("Error connecting to backend.");
      }
    }
  }
};
</script>
<style scoped>
.bg-warning-subtle {
  background-color: #fff9c4 !important;
}
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.5);
  z-index: 1040;
}
</style>
