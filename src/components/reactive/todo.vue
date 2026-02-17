<script setup>
import { ref } from 'vue'

const todo = ref('')
const todos = ref([])

function addTodo() {
  if (todo.value.trim() !== '') {
    todos.value.push(todo.value)
    todo.value = ''
  }
}

function deleteTodo(index) {
  todos.value.splice(index, 1)
}
</script>

<template>
  <div class="todo-container">
    <h2 class="todo-title">Todo List</h2>

    <div class="input-group">
      <input 
        v-model="todo" 
        placeholder="Enter a todo"
        class="todo-input"
        @keyup.enter="addTodo"
      />
      <button @click="addTodo" class="add-btn">Add</button>
    </div>

    <ul class="todos-list" v-if="todos.length > 0">
      <li v-for="(item, index) in todos" :key="index" class="todo-item">
        <span>{{ item }}</span>
        <button @click="deleteTodo(index)" class="delete-btn">×</button>
      </li>
    </ul>
    <p v-else class="empty-message">No todos yet. Add one to get started!</p>
  </div>
</template>

<style scoped>
.todo-container {
  max-width: 500px;
  margin: 20px auto;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.todo-title {
  color: white;
  text-align: center;
  margin-bottom: 20px;
  font-size: 28px;
}

.input-group {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.todo-input {
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  outline: none;
  background: rgba(255, 255, 255, 0.9);
}

.todo-input:focus {
  background: white;
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
}

.add-btn {
  padding: 12px 20px;
  background: white;
  color: #667eea;
  border: none;
  border-radius: 5px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.add-btn:hover {
  background: #f0f0f0;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.todos-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 12px 15px;
  margin-bottom: 8px;
  border-radius: 5px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.todo-item span {
  color: #333;
  font-size: 16px;
  flex: 1;
}

.delete-btn {
  background: #ff6b6b;
  color: white;
  border: none;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.delete-btn:hover {
  background: #ff5252;
  transform: scale(1.1);
}

.empty-message {
  text-align: center;
  color: rgba(255, 255, 255, 0.8);
  font-style: italic;
  margin: 0;
  padding: 20px;
}
</style>