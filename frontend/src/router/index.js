import { createRouter, createWebHistory } from 'vue-router'
import Home from '../components/Home.vue'
import AllDonations from '../components/AllDonations.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/donations', component: AllDonations }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
