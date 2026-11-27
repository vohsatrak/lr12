<template>
  <nav class="navbar">
    <h1>Лабораторная 12</h1>
    <div class="links">
      <RouterLink to="/">О проекте</RouterLink>
      <RouterLink to="/api">API данные</RouterLink>
      <RouterLink to="/form">Контакты</RouterLink>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: #2c3e50;
  color: white;
  padding: 15px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.links a {
  color: white;
  text-decoration: none;
  margin-left: 20px;
  font-size: 16px;
}
.links a.router-link-active {
  font-weight: bold;
  border-bottom: 2px solid white;
  padding-bottom: 3px;
}
</style>