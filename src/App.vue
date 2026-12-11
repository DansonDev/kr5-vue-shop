<script setup>
import { computed, ref } from 'vue'
import { products } from './data/products.js'

const searchQuery = ref('')
const selectedCategory = ref('all')
const sortType = ref('default')
const addedCount = ref(0)

const visibleProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase().replaceAll('ё', 'е')
  const result = products.filter((product) => {
    const title = product.title.toLowerCase().replaceAll('ё', 'е')
    const matchesCategory = selectedCategory.value === 'all' || product.category === selectedCategory.value
    return title.includes(query) && matchesCategory
  })

  if (sortType.value === 'price-asc') result.sort((a, b) => a.price - b.price)
  if (sortType.value === 'price-desc') result.sort((a, b) => b.price - a.price)
  if (sortType.value === 'title-asc') result.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
  return result
})

function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽'
}

function getCategoryTitle(category) {
  return { kitchen: 'Кухня', home: 'Дом', electronics: 'Электроника' }[category]
}

function handleAddToCart(product) {
  if (!product.isAvailable) return
  addedCount.value++
  console.log('Добавлено:', product.title)
}
</script>

<template>
  <header class="site-header">
    <div class="container">
      <h1>Vue Shop</h1>
      <p>Учебный интернет-магазин техники для дома</p>
    </div>
  </header>

  <main class="container">
    <h2>Каталог товаров</h2>
    <p aria-live="polite">Найдено товаров: <strong>{{ visibleProducts.length }}</strong></p>
    <p aria-live="polite">Добавлено товаров: <strong>{{ addedCount }}</strong></p>
    <form class="catalog-controls" @submit.prevent>
      <label for="catalog-search">
        Поиск товара
        <input id="catalog-search" v-model="searchQuery" type="search" placeholder="Введите название товара">
      </label>
      <label for="category-filter">
        Категория
        <select id="category-filter" v-model="selectedCategory">
          <option value="all">Все категории</option>
          <option value="kitchen">Кухня</option>
          <option value="home">Дом</option>
          <option value="electronics">Электроника</option>
        </select>
      </label>
      <label for="sort-select">
        Сортировка
        <select id="sort-select" v-model="sortType">
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="title-asc">По названию А–Я</option>
        </select>
      </label>
    </form>

    <div v-if="visibleProducts.length > 0" class="products-grid">
      <article v-for="product in visibleProducts" :key="product.id" class="product-card">
        <img :src="product.image" alt="" width="600" height="400">
        <div class="product-card__body">
          <h3>{{ product.title }}</h3>
          <p>{{ product.description }}</p>
          <p><strong>{{ formatPrice(product.price) }}</strong></p>
          <p>Категория: {{ getCategoryTitle(product.category) }}</p>
          <p>Рейтинг: {{ product.rating }}</p>
          <p :class="product.isAvailable ? 'in-stock' : 'out-of-stock'">
            {{ product.isAvailable ? 'В наличии' : 'Нет в наличии' }}
          </p>
          <button type="button" :disabled="!product.isAvailable" @click="handleAddToCart(product)">
            {{ product.isAvailable ? 'Добавить' : 'Недоступно' }}
          </button>
        </div>
      </article>
    </div>
    <p v-else class="notice">По выбранным условиям товары не найдены.</p>
  </main>
</template>
