import api from './api';

export async function getExpenses() {
  const response = await api.get('/expenses');
  return response.data;
}

export async function createExpense(expense) {
  const response = await api.post('/expenses', expense);
  return response.data;
}

export async function updateExpense(id, expense) {
  const response = await api.put(`/expenses/${id}`, expense);
  return response.data;
}

export async function deleteExpense(id) {
  const response = await api.delete(`/expenses/${id}`);
  return response.data;
}
