<template>
    <div class="login-container">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT45X3Wdo4CBDyHIcfTE_PnhANa38ptwRHFDQ&s" alt="background" class="background-image">
        <form @submit="submitHandler" class="login-form">
            <h2>Login to Valley View Restaurant</h2>
            <div class="form-group">
                <input v-model="email" type="email" placeholder="Enter your Email" required>
            </div>
            <div class="form-group">
                <input v-model="password" type="password" placeholder="Enter your Password" required>
            </div>
            <button type="submit" class="submit-btn">Login</button>
        </form>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const password = ref('')

const submitHandler = (event) => {
  event.preventDefault();
  if (email.value && password.value) {
    console.log("Logged in:", email.value);
    router.push('/home');
  }
}
</script>

<style scoped>
.login-container {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.login-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(138, 118, 118, 0.6);
  z-index: 5;
}

.background-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 1;
}

.login-form {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
  background: rgba(255, 255, 255, 0.95);
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  width: 100%;
  max-width: 400px;
}

.login-form h2 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
  font-size: 24px;
}

.form-group {
  margin-bottom: 20px;
}

.login-form input {
  width: 100%;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.login-form input:focus {
  outline: none;
  border-color: #8B7355;
}

.submit-btn {
  width: 100%;
  padding: 12px;
  background-color: #8B7355;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
}

.submit-btn:hover {
  background-color: #6B5345;
}
</style>
