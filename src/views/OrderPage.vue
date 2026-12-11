<script setup>
import { computed, reactive, ref } from 'vue'

const initialForm = { name: '', email: '', phone: '', comment: '' }
const form = reactive({ ...initialForm })
const submitted = ref(false)
const message = ref('')
const success = ref(false)

const errors = computed(() => {
  const result = {}
  if (form.name.trim().length < 2) result.name = 'Введите имя не короче 2 символов.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    result.email = 'Введите корректный e-mail.'
  }
  const phone = form.phone.trim()
  if (!/^[\d+()\s-]+$/.test(phone) || phone.replace(/\D/g, '').length < 6) {
    result.phone = 'Введите корректный номер телефона.'
  }
  return result
})

function handleSubmit() {
  submitted.value = true
  success.value = Object.keys(errors.value).length === 0
  if (!success.value) {
    message.value = 'Проверьте поля формы.'
    return
  }
  console.table({ ...form })
  Object.assign(form, initialForm)
  submitted.value = false
  message.value = 'Заявка подготовлена. Данные выведены в консоль.'
}

function resetForm() {
  Object.assign(form, initialForm)
  submitted.value = false
  message.value = ''
}
</script>

<template>
  <main class="container">
    <section class="panel order-page">
      <h2>Заявка</h2>
      <p>Укажите имя, электронную почту и телефон.</p>
      <form class="order-form" novalidate @submit.prevent="handleSubmit">
        <div class="order-field">
          <label for="order-name">Имя</label>
          <input
            id="order-name"
            v-model="form.name"
            autocomplete="name"
            required
            :aria-invalid="submitted && !!errors.name"
            :aria-describedby="submitted && errors.name ? 'name-error' : undefined"
          >
          <span v-if="submitted && errors.name" id="name-error" class="form-error">{{ errors.name }}</span>
        </div>
        <div class="order-field">
          <label for="order-email">E-mail</label>
          <input
            id="order-email"
            v-model="form.email"
            type="email"
            autocomplete="email"
            required
            :aria-invalid="submitted && !!errors.email"
            :aria-describedby="submitted && errors.email ? 'email-error' : undefined"
          >
          <span v-if="submitted && errors.email" id="email-error" class="form-error">{{ errors.email }}</span>
        </div>
        <div class="order-field">
          <label for="order-phone">Телефон</label>
          <input
            id="order-phone"
            v-model="form.phone"
            type="tel"
            autocomplete="tel"
            required
            :aria-invalid="submitted && !!errors.phone"
            :aria-describedby="submitted && errors.phone ? 'phone-error' : undefined"
          >
          <span v-if="submitted && errors.phone" id="phone-error" class="form-error">{{ errors.phone }}</span>
        </div>
        <div class="order-field">
          <label for="order-comment">Комментарий</label>
          <textarea id="order-comment" v-model="form.comment" rows="4"></textarea>
        </div>
        <div class="actions">
          <button type="submit">Отправить заявку</button>
          <button class="button-link--secondary" type="button" @click="resetForm">Очистить</button>
        </div>
        <p v-if="message" class="notice" :class="success ? 'in-stock' : 'form-error'" role="status">
          {{ message }}
        </p>
      </form>
    </section>
  </main>
</template>
