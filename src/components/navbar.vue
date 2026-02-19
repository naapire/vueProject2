<template>
    <nav class="navbar">
        <div class="nav-container">
            <div class="nav-brand">
                <h1>Valley View Restaurant</h1>
            </div>
            <ul class="nav-links">
                <li><router-link to="/home" :class="{ active: isActive('home') }">Home</router-link></li>
                <li><router-link to="/about" :class="{ active: isActive('about') }">About</router-link></li>
                <li><router-link to="/budget" :class="{ active: isActive('budget') }">Budget</router-link></li>
                <li><router-link to="/gallery" :class="{ active: isActive('gallery') }">Gallery</router-link></li>
                <li><button @click="logout" class="logout-btn">Logout</button></li>
            </ul>
        </div>
    </nav>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const isActive = (name) => {
  return route.path.includes(name)
}

const logout = () => {
  router.push('/')
}
</script>

<style scoped>
.navbar {
  background-color: #d66666;
  padding: 0;
  box-shadow: 0 2px 8px rgba(239, 118, 118, 0.2);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
}

.nav-brand h1 {
  color: white;
  margin: 0;
  font-size: 24px;
  font-weight: bold;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 30px;
  margin: 0;
  padding: 0;
  align-items: center;
}

.nav-links a {
  color: white;
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
  padding: 8px 16px;
  border-radius: 5px;
  transition: background-color 0.3s;
}

.nav-links a:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.nav-links a.active {
  background-color: rgba(255, 255, 255, 0.2);
  border-bottom: 2px solid white;
}

.logout-btn {
  background-color: #d75c58;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  transition: background-color 0.3s;
}

.logout-btn:hover {
  background-color: #ec504a;
}
</style>
