<template>
  <div class="app-container">
    <NavBar />
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
</script>

<style>
body {
  margin: 0;
  background-color: #f4f7f6;
  font-family: Arial, sans-serif;
}
.app-container {
  min-height: 100vh;
}
.main-content {
  max-width: 900px;
  margin: 40px auto;
  padding: 0 20px;
}
</style>