<template>
  <div class="page">
    <h1>Данные из API</h1>
    
    <div v-if="store.apiData">
      <div v-for="user in store.apiData" :key="user.id" class="card">
        <h3>{{ user.name }}</h3>
        <p>{{ user.email }}</p>
        <p>{{ user.phone }}</p>
        <p>{{ user.address.city }}, {{ user.address.street }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useMainStore } from '../store/mainStore'

const store = useMainStore()

onMounted(() => {
  if (!store.apiData) {
    store.fetchApiData()
  }
})
</script>

<style scoped>
.page {
  background: white;
  padding: 30px;
  border-radius: 8px;
  border: 1px solid #eee;
  max-width: 600px;
  margin: 0 auto;
}

h1 { 
  color: #3498db; 
}

.card {
  border: 1px solid #eee;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 15px; /* Отступ между карточками */
  background: #fafafa;
}

.card h3 { 
  margin-top: 0; 
  color: #2c3e50; 
}

.card p { 
  margin: 5px 0; 
  color: #666; 
  font-size: 14px; 
}
</style>