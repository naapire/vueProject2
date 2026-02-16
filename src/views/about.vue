<template>
    <div class="about-page">
        <Navbar />
        <div class="about-content">
            <h1>About Valley View Restaurant</h1>
            <p>Valley View Restaurant is a cozy place where we serve delicious food in a comfortable setting.</p>
        </div>
    </div>
</template>

<script setup>
import Navbar from '../components/navbar.vue'
</script>

<style scoped>
.about-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f5f5 0%, #efefef 100%);
}

.about-content {
  padding: 60px 20px;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

.about-content h1 {
  font-size: 48px;
  color: #333;
  margin-bottom: 20px;
  font-weight: bold;
}

.about-content p {
  font-size: 20px;
  color: #666;
  line-height: 1.6;
  max-width: 600px;
  margin: 0 auto;
}
</style>