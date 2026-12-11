<template>
  <header class="site-header">
    <div class="container site-header__inner">
      <div>
        <h1>Vue Shop</h1>
        <p>Учебный интернет-магазин техники для дома</p>
      </div>
      <nav class="site-nav" aria-label="Основная навигация">
        <RouterLink to="/">Главная</RouterLink>
        <RouterLink to="/catalog">Каталог</RouterLink>
        <RouterLink to="/order">Заявка</RouterLink>
        <RouterLink to="/cart">Корзина</RouterLink>
      </nav>
    </div>
  </header>
</template>
