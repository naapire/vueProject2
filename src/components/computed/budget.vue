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
  <div class="budget-contain">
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
.budget-contain {
  max-width: 600px;
  margin: 40px auto;
  padding: 24px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  font-family: system-ui, sans-serif;
}

.budget-title {
  text-align: center;
  margin-bottom: 20px;
  font-size: 24px;
  color: #333;
}

.input-group {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.budget-input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
}

.budget-input:focus {
  outline: none;
  border-color: #6366f1;
}

.add-btn {
  padding: 10px 14px;
  background: #f16363;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.add-btn:hover {
  background: #f16363;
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
  padding: 10px 12px;
  border-bottom: 1px solid #eee;
   color: #080000;
}

.amount {
  font-weight: 600;
  color: #080000;
}

.delete-btn {
  background: none;
  border: none;
  color: #ef4444;
  font-size: 18px;
  cursor: pointer;
}

.empty-message {
  text-align: center;
  color: #282626;
  margin: 16px 0;
}

.total-section {
  margin-top: 16px;
  text-align: right;
  font-weight: 600;
  color: #333;
}

</style>
