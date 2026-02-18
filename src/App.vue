<template>
  <nav class="navbar">
    <div class="nav-container">
      <router-link to="/" class="nav-link">Login</router-link>
      <router-link to="/home" class="nav-link">Home</router-link>
      <router-link to="/about" class="nav-link">About</router-link>
    </div>
  </nav>

  <main>
    <router-view />
  </main>
</template>

<script setup>
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.navbar {
  background-color: #333;
  padding: 1rem 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  gap: 2rem;
  padding: 0 20px;
}

.nav-link {
  color: white;
  text-decoration: none;
  font-size: 1.1rem;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.nav-link:hover {
  background-color: #555;
}

.nav-link.router-link-active {
  background-color: #4CAF50;
}

main {
  min-height: calc(100vh - 60px);
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
</style>
