<script setup>
const model = defineModel({ type: String, default: '' })

defineProps({
  inputId: { type: String, default: 'search-input' },
  label: { type: String, default: 'Поиск' },
  placeholder: { type: String, default: '' },
})
</script>

<template>
  <label :for="inputId">
    {{ label }}
    <input :id="inputId" v-model="model" type="search" :placeholder="placeholder">
  </label>
</template>
