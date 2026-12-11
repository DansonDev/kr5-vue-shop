<script setup>
import { computed, onMounted, ref } from 'vue'
import CatalogControls from '../components/CatalogControls.vue'
import ProductList from '../components/ProductList.vue'
import { getProducts } from '../api/productsApi.js'
import { addToCart, cartCount } from '../state/cart.js'

const searchQuery = ref('')
const selectedCategory = ref('all')
const sortType = ref('default')
const products = ref([])
const loading = ref(true)
const loadError = ref(false)

const visibleProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase().replaceAll('ё', 'е')
  const result = products.value.filter((product) => {
    const title = product.title.toLowerCase().replaceAll('ё', 'е')
    const matchesCategory = selectedCategory.value === 'all' || product.category === selectedCategory.value
    return title.includes(query) && matchesCategory
  })

  if (sortType.value === 'price-asc') result.sort((a, b) => a.price - b.price)
  if (sortType.value === 'price-desc') result.sort((a, b) => b.price - a.price)
  if (sortType.value === 'title-asc') result.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
  return result
})

async function loadProducts() {
  loading.value = true
  loadError.value = false
  try {
    products.value = await getProducts()
  } catch {
    loadError.value = true
  } finally {
    loading.value = false
  }
}

onMounted(loadProducts)
</script>

<template>
  <main class="container">
    <h2>Каталог товаров</h2>
    <p v-if="loading" class="notice" role="status">Загрузка товаров…</p>
    <div v-else-if="loadError" class="notice" role="alert">
      <p>Не удалось загрузить товары.</p>
      <button type="button" @click="loadProducts">Повторить загрузку</button>
    </div>
    <template v-else>
      <div class="catalog-counts" aria-live="polite">
        <p>Найдено товаров: <strong>{{ visibleProducts.length }}</strong></p>
        <p>Добавлено товаров: <strong>{{ cartCount }}</strong></p>
      </div>
      <CatalogControls
        v-model:search="searchQuery"
        v-model:category="selectedCategory"
        v-model:sort="sortType"
      />
      <ProductList :products="visibleProducts" @add-to-cart="addToCart" />
    </template>
  </main>
</template>
