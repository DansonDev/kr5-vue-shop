<template>
  <main class="container">
    <section class="panel">
      <h2>404 — Страница не найдена</h2>
      <p>Проверьте адрес страницы или вернитесь на главную.</p>
      <RouterLink class="button-link" :to="{ name: 'home' }">На главную</RouterLink>
    </section>
  </main>
</template>
