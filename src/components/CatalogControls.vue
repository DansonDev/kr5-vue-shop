<script setup>
import SearchInput from './SearchInput.vue'

const searchModel = defineModel('search', { type: String, default: '' })
const categoryModel = defineModel('category', { type: String, default: 'all' })
const sortModel = defineModel('sort', { type: String, default: 'default' })
</script>

<template>
  <form class="catalog-controls" @submit.prevent>
    <SearchInput
      v-model="searchModel"
      input-id="catalog-search"
      label="Поиск товара"
      placeholder="Введите название товара"
    />
    <label for="category-filter">
      Категория
      <select id="category-filter" v-model="categoryModel">
        <option value="all">Все категории</option>
        <option value="kitchen">Кухня</option>
        <option value="home">Дом</option>
        <option value="electronics">Электроника</option>
      </select>
    </label>
    <label for="sort-select">
      Сортировка
      <select id="sort-select" v-model="sortModel">
        <option value="default">По умолчанию</option>
        <option value="price-asc">Сначала дешевле</option>
        <option value="price-desc">Сначала дороже</option>
        <option value="title-asc">По названию А–Я</option>
      </select>
    </label>
  </form>
</template>
