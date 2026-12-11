<script setup>
import { computed, ref } from 'vue'
import CatalogControls from '../components/CatalogControls.vue'
import ProductList from '../components/ProductList.vue'
import { products } from '../data/products.js'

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

function handleAddToCart(product) {
  if (!product.isAvailable) return
  addedCount.value++
  console.log('Добавлено:', product.title)
}
</script>

<template>
  <main class="container">
    <h2>Каталог товаров</h2>
    <div class="catalog-counts" aria-live="polite">
      <p>Найдено товаров: <strong>{{ visibleProducts.length }}</strong></p>
      <p>Добавлено товаров: <strong>{{ addedCount }}</strong></p>
    </div>
    <CatalogControls
      v-model:search="searchQuery"
      v-model:category="selectedCategory"
      v-model:sort="sortType"
    />
    <ProductList :products="visibleProducts" @add-to-cart="handleAddToCart" />
  </main>
</template>
