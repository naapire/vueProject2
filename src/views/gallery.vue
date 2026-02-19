<script setup>
import PhotoItem from '../components/styleBinding/photo.vue'
import Navbar from '../components/navbar.vue'

import m1 from '../assets/m1.jpeg'
import m2 from '../assets/m2.jpeg'
import m3 from '../assets/m3.jpeg'
import m4 from '../assets/m4.jpeg'

const photos = [m1, m2, m3, m4]
</script>

<template>
<div class="gallery-container">
  
    <Navbar />
  <div class="gallery">
    
    <PhotoItem
      v-for="(p, i) in photos"
      :key="i"
      :src="p"
      :style="{ transform: `rotate(${i * 6 - 6}deg)` }"
    />
  </div>
</div>
</template>

<style scoped>
.gallery {
  display: flex;
  gap: 20px;
  justify-content: center;
  margin-top: 60px;
  
}
.gallery-container {
  min-height: 100vh;
  background-color: rgb(229, 227, 235);
}
</style>
