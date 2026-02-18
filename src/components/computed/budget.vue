<script setup>
import { reactive, computed } from 'vue'

const state = reactive({
  need: '',
  amount: 0,
  expenses: []
})

const total = computed(() => {
  return state.expenses.reduce((sum, e) => sum + e.amount, 0)
})

function addExpense() {
  if (state.need.trim() && state.amount > 0) {
    state.expenses.push({ need: state.need, amount: state.amount })
    state.need = ''
    state.amount = 0
  }
}

function deleteExpense(i) {
  state.expenses.splice(i, 1)
}
</script>

<template>
  <div class="budget-container">
    <h2 class="budget-title">Budget Tracker</h2>
    <div class="input-group">
      <input v-model="state.need" placeholder="Expense" class="budget-input" @keyup.enter="addExpense" />
      <input v-model.number="state.amount" type="number" placeholder="Amount" class="budget-input" @keyup.enter="addExpense" />
      <button @click="addExpense" class="add-btn">Add</button>
    </div>
    <ul class="expenses-list" v-if="state.expenses.length">
      <li v-for="(e, i) in state.expenses" :key="i" class="expense-item">
        <span>{{ e.need }}</span>
        <span class="amount">${{ e.amount.toFixed(2) }}</span>
        <button @click="deleteExpense(i)" class="delete-btn">×</button>
      </li>
    </ul>
    <p v-else class="empty-message">No expenses yet.</p>
    <div class="total-section" v-if="state.expenses.length">
      <strong>Total: ${{ total.toFixed(2) }}</strong>
    </div>
  </div>
</template>

<style scoped>
.budget-container {
  max-width: 500px;
  margin: 20px auto;
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.budget-title {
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

.budget-input {
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  background: rgba(255, 255, 255, 0.9);
}

.budget-input:focus {
  outline: none;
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
}

.expenses-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.expense-item {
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

.expense-item span {
  color: #333;
  font-size: 16px;
}

.amount {
  color: #667eea;
  font-weight: bold;
  margin: 0 10px;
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
  transition: all 0.3s ease;
}

.delete-btn:hover {
  background: #ff5252;
  transform: scale(1.1);
}

.empty-message {
  text-align: center;
  color: rgba(255, 255, 255, 0.8);
  padding: 20px;
  margin: 0;
}

.total-section {
  margin-top: 16px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 5px;
  color: white;
  text-align: right;
}
</style>
