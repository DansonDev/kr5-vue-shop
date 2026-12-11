<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getProductById } from '../api/productsApi.js'
import { formatPrice, getCategoryTitle } from '../utils/productFormat.js'

const route = useRoute()
const product = ref()
const loading = ref(true)
const loadError = ref(false)
let requestNumber = 0

async function loadProduct() {
  const currentRequest = ++requestNumber
  loading.value = true
  loadError.value = false
  try {
    const result = await getProductById(route.params.productId)
    if (currentRequest === requestNumber) product.value = result
  } catch {
    if (currentRequest === requestNumber) loadError.value = true
  } finally {
    if (currentRequest === requestNumber) loading.value = false
  }
}

watch(() => route.params.productId, loadProduct, { immediate: true })
</script>

<template>
  <main class="container">
    <p v-if="loading" class="notice" role="status">Загрузка товара…</p>
    <div v-else-if="loadError" class="notice" role="alert">
      <p>Не удалось загрузить товар.</p>
      <button type="button" @click="loadProduct">Повторить загрузку</button>
    </div>
    <article v-else-if="product" class="panel product-details">
      <img v-if="product.image" :src="product.image" alt="" width="600" height="400">
      <div>
        <h2>{{ product.title }}</h2>
        <p>{{ product.description }}</p>
        <p>Категория: {{ getCategoryTitle(product.category) }}</p>
        <p>Цена: <strong>{{ formatPrice(product.price) }}</strong></p>
        <p>Рейтинг: {{ product.rating }}</p>
        <p :class="product.isAvailable ? 'in-stock' : 'out-of-stock'">
          {{ product.isAvailable ? 'В наличии' : 'Нет в наличии' }}
        </p>
        <div class="actions">
          <RouterLink class="button-link" :to="{ name: 'order', query: { product: product.title } }">
            Оставить заявку
          </RouterLink>
          <RouterLink class="button-link button-link--secondary" :to="{ name: 'catalog' }">
            Назад в каталог
          </RouterLink>
        </div>
      </div>
    </article>
    <section v-else class="panel">
      <h2>Товар не найден</h2>
      <p>Проверьте адрес товара или вернитесь в каталог.</p>
      <RouterLink class="button-link" :to="{ name: 'catalog' }">Вернуться в каталог</RouterLink>
    </section>
  </main>
</template>
