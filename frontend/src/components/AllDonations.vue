<template>
  <div class="all-donations-page">
    <div class="container mt-5">
      <div class="row">  
        <div class="col-12">
          <div class="d-flex justify-content-between align-items-center mb-4">
          <!-- Back Button -->
          <router-link to="/" class="btn btn-primary d-flex align-items-center shadow-sm px-3 py-2">
              <i class="bi bi-arrow-left me-2"></i> Back to Home
          </router-link>

          <!-- Heading -->
           <h2 class="text-center flex-grow-1 fw-bold text-primary mb-0">
               All Donation Records
           </h2>
          </div>
          <!-- Loading State -->
          <div v-if="loading" class="text-center py-5">
            <div class="spinner-border text-success" role="status">
              <span class="visually-hidden">Loading...</span>
            </div>
            <p class="mt-3 text-muted">Loading donation records...</p>
          </div>

          <!-- Error State -->
          <div v-else-if="error" class="alert alert-danger" role="alert">
            <h4 class="alert-heading">Error!</h4>
            <p>{{ error }}</p>
            <hr>
            <button @click="fetchDonations" class="btn btn-outline-danger">Try Again</button>
          </div>

          <!-- No Data State -->
          <div v-else-if="donations.length === 0" class="text-center py-5">
            <div class="text-muted">
              <i class="bi bi-inbox display-1"></i>
              <h4 class="mt-3">No Donations Found</h4>
              <p>There are no donation records available at the moment.</p>
            </div>
          </div>

          <!-- Donations Table -->
          <div v-else class="table-responsive">
            <table class="table table-striped table-hover text-center">
              <thead class="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Amount (₹)</th>
                  <th>Message</th>
                  <th>Date</th>
                  <!-- <th>Actions</th> -->
                </tr>
              </thead>
              <tbody>
                <tr v-for="donation in donations" :key="donation.id" >
                  <td>{{ donation.id }}</td>
                  <td class="fw-semibold">{{ donation.name }}</td>
                  <td>{{ donation.email }}</td>
                  <td class="text-success fw-bold">₹{{ donation.amount.toLocaleString() }}</td>
                  <td>
                    <span v-if="donation.message" class="text-truncate d-inline-block" style="max-width: 200px;" :title="donation.message">
                      {{ donation.message }}
                    </span>
                    <span v-else class="text-muted">-</span>
                  </td>
                  <td class="text-success fw-bold">
                       {{ new Date(donation.donation_date).toISOString().split("T")[0] }}
                  </td>

                  <!-- <td>{{ formatDate(donation.created_at) }}</td> -->
                  <!-- <td>
                    <button @click="viewDonation(donation)" class="btn btn-sm btn-outline-primary me-2">
                      <i class="bi bi-eye"></i> View
                    </button>
                    <button @click="deleteDonation(donation.id)" class="btn btn-sm btn-outline-danger">
                      <i class="bi bi-trash"></i> Delete
                    </button>
                  </td> -->
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Summary Cards -->
          <div v-if="donations.length > 0">
            <div class="col-md-4">
              <div class="card bg-primary text-white">
                <div class="card-body text-center">
                  <p class="mb-0 font-bold text-white fs-6">Total Donations: {{ donations.length }}</p>
                </div>
              </div>
            </div>
            <!-- <div class="col-md-4">
              <div class="card bg-success text-white">
                <div class="card-body text-center">
                  <h3>₹{{ totalAmount.toLocaleString() }}</h3>
                  <p class="mb-0">Total Amount</p>
                </div>
              </div>
            </div> -->
            <!-- <div class="col-md-4">
              <div class="card bg-info text-white">
                <div class="card-body text-center">
                  <h3>₹{{ averageAmount.toLocaleString() }}</h3>
                  <p class="mb-0">Average Donation</p>
                </div>
              </div>
            </div> -->

          </div>
        </div>
      </div>
    </div>

    <!-- View Donation Modal -->
    <!-- <div v-if="showViewModal" class="modal fade show d-block" tabindex="-1">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">Donation Details</h5>
            <button type="button" class="btn-close" @click="closeViewModal"></button>
          </div>
          <div class="modal-body" v-if="selectedDonation">
            <div class="row">
              <div class="col-md-6">
                <p><strong>ID:</strong> {{ selectedDonation.id }}</p>
                <p><strong>Name:</strong> {{ selectedDonation.name }}</p>
                <p><strong>Email:</strong> {{ selectedDonation.email }}</p>
              </div>
              <div class="col-md-6">
                <p><strong>Amount:</strong> ₹{{ selectedDonation.amount.toLocaleString() }}</p>
                <p><strong>Date:</strong> {{ formatDate(selectedDonation.created_at) }}</p>
                <p><strong>Message:</strong> {{ selectedDonation.message || 'No message provided' }}</p>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeViewModal">Close</button>
          </div>
        </div>
      </div>
    </div> -->
    <!-- Modal Backdrop -->
    <div v-if="showViewModal" class="modal-backdrop fade show"></div>
  </div>
</template>

<script>
import axios from "axios";
export default {
  name: "AllDonations",
  data() {
    return {
      donations: [],
      loading: false,
      error: null,
      showViewModal: false,
      selectedDonation: null
    };
  },
  computed: {
    totalAmount() {
      return this.donations.reduce((sum, donation) => sum + donation.amount, 0);
    }
  },
  mounted() {
    this.fetchDonations();
  },
  methods: {
    async fetchDonations() {
      this.loading = true;
      this.error = null;
      try {
        const response = await axios.get("http://localhost:3000/api/alldonationdata");
        if (response.data.success) {
          this.donations = response.data.data;
        } else {
          this.error = "Failed to fetch donations";
        }
      } catch (error) {
        console.error("Error fetching donations:", error);
        this.error = "Error connecting to server. Please check if backend is running.";
      } finally {
        this.loading = false;
      }
    },
    // refreshData() {
    //   this.fetchDonations();
    // },
    // viewDonation(donation) {
    //   this.selectedDonation = donation;
    //   this.showViewModal = true;
    // },
    // closeViewModal() {
    //   this.showViewModal = false;
    //   this.selectedDonation = null;
    // },

    // async deleteDonation(id) {
    //   if (confirm("Are you sure you want to delete this donation record?")) {
    //     try {
    //       // Note: You might want to add a delete API endpoint in your backend
    //       console.log("Delete donation with ID:", id);
    //       alert("Delete functionality can be implemented by adding a delete API endpoint");
    //     } catch (error) {
    //       console.error("Error deleting donation:", error);
    //       alert("Error deleting donation");
    //     }
    //   }
    // },
    // formatDate(dateString) {
    //   if (!dateString) return 'N/A';
    //   const date = new Date(dateString);
    //   return date.toLocaleDateString('en-IN', {
    //     year: 'numeric',
    //     month: 'short',
    //     day: 'numeric',
    //     hour: '2-digit',
    //     minute: '2-digit'
    //   });
    // }
  }
};

</script>
<style scoped>
.all-donations-page {
  min-height: 100vh;
  background-color: #f8f9fa;
}
.table th {
  border-top: none;
}
.card {
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  border: none;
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
.text-truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
