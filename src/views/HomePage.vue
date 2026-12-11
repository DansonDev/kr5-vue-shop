<template>
  <main class="container">
    <section class="panel">
      <h2>Учебный интернет-магазин на Vue</h2>
      <p>Выберите технику для дома в каталоге или оставьте заявку.</p>
      <div class="actions">
        <RouterLink class="button-link" :to="{ name: 'catalog' }">Перейти в каталог</RouterLink>
        <RouterLink class="button-link button-link--secondary" :to="{ name: 'order' }">Оставить заявку</RouterLink>
      </div>
    </section>
  </main>
</template>
