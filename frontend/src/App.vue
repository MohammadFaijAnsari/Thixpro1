<script setup>
import Topbar from './components/Topbar.vue';
import Footer from './components/Footer.vue';
</script>
<template>
  <Topbar/>
  <router-view />
  <Footer/>
</template>

<style scoped>
 body{
  overflow: hidden;
 }
</style>
