<template>
<div class="home-page">
  <Navbar />
  <div class="home-content">
    <h1>Welcome to Valley View Restaurant</h1>
    <p>We serve quality food in a comfortable setting.</p>
    <todo />
    <budget />
  </div>
</div>  
</template>

<script setup>
import Navbar from '../components/navbar.vue'
import todo from '@/components/reactive/todo.vue';
import budget from '@/components/computed/budget.vue';
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f5f5 0%, #efefef 100%);
}

.home-content {
  padding: 60px 20px;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

.home-content h1 {
  font-size: 48px;
  color: #333;
  margin-bottom: 20px;
  font-weight: bold;
}

.home-content p {
  font-size: 20px;
  color: #666;
  line-height: 1.6;
}
</style>
