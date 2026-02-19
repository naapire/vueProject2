<script setup>
import budget from '@/components/computed/budget.vue';
import Navbar from '../components/navbar.vue'
</script>

<template>
  <div class="budget-container">
    <Navbar />
    <div class="budget-content">
      <h1>WELCOME TO BUDGET TRACKER PAGE</h1>
      <budget />
    </div>
  </div>
</template>

<style scoped>
.budget-container {
  min-height: 100vh;
  background-color:rgb(229, 227, 235);
}

.budget-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

h1 {
  color: #333;
  text-align: center;
  margin-bottom: 30px;
  font-size: 28px;
}
</style>