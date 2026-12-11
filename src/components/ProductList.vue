<script setup>
import ProductCard from './ProductCard.vue'

defineProps({ products: { type: Array, required: true } })
defineEmits(['add-to-cart'])
</script>

<template>
  <div v-if="products.length > 0" class="products-grid">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      @add-to-cart="$emit('add-to-cart', $event)"
    />
  </div>
  <p v-else class="notice">По выбранным условиям товары не найдены.</p>
</template>
