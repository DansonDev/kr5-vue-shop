<script setup>
import { formatPrice, getCategoryTitle } from '../utils/productFormat.js'

defineProps({ product: { type: Object, required: true } })
defineEmits(['add-to-cart'])
</script>

<template>
  <article class="product-card">
    <img v-if="product.image" :src="product.image" alt="" width="600" height="400">
    <div class="product-card__body">
      <h3><RouterLink :to="{ name: 'product', params: { productId: product.id } }">{{ product.title }}</RouterLink></h3>
      <p>{{ product.description }}</p>
      <p><strong>{{ formatPrice(product.price) }}</strong></p>
      <p>Категория: {{ getCategoryTitle(product.category) }}</p>
      <p>Рейтинг: {{ product.rating }}</p>
      <p :class="product.isAvailable ? 'in-stock' : 'out-of-stock'">
        {{ product.isAvailable ? 'В наличии' : 'Нет в наличии' }}
      </p>
      <div class="product-card__actions actions">
        <RouterLink class="button-link button-link--secondary" :to="{ name: 'product', params: { productId: product.id } }">
          Подробнее
        </RouterLink>
        <button type="button" :disabled="!product.isAvailable" @click="$emit('add-to-cart', product)">
          {{ product.isAvailable ? 'Добавить' : 'Недоступно' }}
        </button>
      </div>
    </div>
  </article>
</template>
