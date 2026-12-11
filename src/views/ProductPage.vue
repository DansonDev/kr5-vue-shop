<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { formatPrice, getCategoryTitle, products } from '../data/products.js'

const route = useRoute()
const product = computed(() => {
  const productId = Number(route.params.productId)
  return products.find((item) => item.id === productId)
})
</script>

<template>
  <main class="container">
    <article v-if="product" class="panel product-details">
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
          <RouterLink class="button-link" to="/order">Оставить заявку</RouterLink>
          <RouterLink class="button-link button-link--secondary" to="/catalog">Назад в каталог</RouterLink>
        </div>
      </div>
    </article>
    <section v-else class="panel">
      <h2>Товар не найден</h2>
      <p>Проверьте адрес товара или вернитесь в каталог.</p>
      <RouterLink class="button-link" to="/catalog">Вернуться в каталог</RouterLink>
    </section>
  </main>
</template>
