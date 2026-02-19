<script setup>
import { ref, computed } from 'vue'

defineProps({ src: String })

const isOpen = ref(false)

const classes = computed(() => ({
  photo: true,
  open: isOpen.value,
  rotate: !isOpen.value
}))
</script>

<template>
  <div v-if="isOpen" class="overlay" @click="isOpen = false"></div>

  <img
    :src="src"
    :class="classes"
    @click="isOpen = !isOpen"
  />
</template>

<style scoped>
.photo {
  width: 160px;
  height: 160px;
  object-fit: cover;
  border-radius: 12px;
  cursor: pointer;
  transition: transform 0.4s ease;
}


.rotate {
  animation: spin 12s linear infinite;
}


.photo.open {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  object-fit: contain;
  background: rgb(229, 227, 235);
  border-radius: 0;
  animation: none;
  z-index: 100;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.overlay {
  position: fixed;
  inset: 0;
  background: rgba(216, 204, 204, 0.75);
  z-index: 50;
}
</style>
