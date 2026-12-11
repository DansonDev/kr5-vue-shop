<script setup>
import { computed } from 'vue'
import { cartItems, removeFromCart } from '../state/cart.js'
import { formatPrice } from '../utils/productFormat.js'

const total = computed(() => cartItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0))
</script>

<template>
  <main class="container">
    <section class="panel">
      <h2>Корзина</h2>
      <template v-if="cartItems.length">
        <ul class="cart-list">
          <li v-for="item in cartItems" :key="item.id">
            <div>
              <RouterLink :to="{ name: 'product', params: { productId: item.id } }">
                {{ item.title }}
              </RouterLink>
              <p>{{ item.quantity }} шт. × {{ formatPrice(item.price) }}</p>
            </div>
            <button type="button" class="button-link--secondary" @click="removeFromCart(item.id)">
              Удалить
            </button>
          </li>
        </ul>
        <p>Итого: <strong>{{ formatPrice(total) }}</strong></p>
      </template>
      <p v-else>Корзина пока пуста.</p>
      <RouterLink class="button-link" :to="{ name: 'catalog' }">Перейти в каталог</RouterLink>
    </section>
  </main>
</template>
