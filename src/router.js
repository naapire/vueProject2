import { createRouter, createWebHistory } from 'vue-router'
import Login from './views/login.vue'
import Home from './views/index.vue'
import About from './views/about.vue'

const routes = [
  {
    path: '/',
    name: 'Login',
    component: Login
  },
  {
    path: '/home',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    component: About
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
