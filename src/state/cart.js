import { computed, ref } from 'vue'

export const cartItems = ref([])
export const cartCount = computed(() => cartItems.value.reduce((sum, item) => sum + item.quantity, 0))

export function addToCart(product) {
  if (!product.isAvailable) return

  const item = cartItems.value.find((entry) => entry.id === product.id)
  if (item) {
    item.quantity++
  } else {
    cartItems.value.push({ id: product.id, title: product.title, price: product.price, quantity: 1 })
  }
}

export function removeFromCart(id) {
  cartItems.value = cartItems.value.filter((item) => item.id !== id)
}
