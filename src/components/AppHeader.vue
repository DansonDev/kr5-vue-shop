<template>
  <header class="site-header">
    <div class="container site-header__inner">
      <div>
        <h1>Vue Shop</h1>
        <p>Учебный интернет-магазин техники для дома</p>
      </div>
      <nav class="site-nav" aria-label="Основная навигация">
        <RouterLink :to="{ name: 'home' }">Главная</RouterLink>
        <RouterLink :to="{ name: 'catalog' }">Каталог</RouterLink>
        <RouterLink :to="{ name: 'order' }">Заявка</RouterLink>
        <RouterLink :to="{ name: 'cart' }">Корзина</RouterLink>
      </nav>
    </div>
  </header>
</template>
