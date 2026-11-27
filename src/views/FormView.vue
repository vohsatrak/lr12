<template>
  <div class="page">
    <h1>Форма обратной связи</h1>
    
    <form @submit.prevent="store.submitForm">
      <div class="form-group">
        <label>Имя:</label>
        <input v-model="store.formData.firstName" type="text" required />
      </div>
      <div class="form-group">
        <label>Фамилия:</label>
        <input v-model="store.formData.lastName" type="text" required />
      </div>
      <div class="form-group">
        <label>Email:</label>
        <input v-model="store.formData.email" type="email" required />
      </div>
      <button type="submit">Отправить</button>
    </form>

    <div v-if="store.submissionResult" class="result">
      <h3>Ответ API:</h3>
      <pre>{{ JSON.stringify(store.submissionResult, null, 2) }}</pre>
    </div>
  </div>
</template>

<script setup>
import { useMainStore } from '../store/mainStore'
const store = useMainStore()
</script>

<style scoped>
.page {
  background: white;
  padding: 30px;
  border-radius: 8px;
  max-width: 500px;
  margin: 0 auto;
}
h1 {
  color: #3498db;
  margin-top: 0;
  margin-bottom: 20px;
}
.form-group {
  margin-bottom: 15px;
}
label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}
input {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-sizing: border-box;
}
button {
  width: 100%;
  padding: 10px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
.result {
  margin-top: 20px;
  padding: 15px;
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 4px;
}
pre {
  margin: 0;
  white-space: pre-wrap;
}
</style>