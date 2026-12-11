export function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽'
}

export function getCategoryTitle(category) {
  const titles = { kitchen: 'Кухня', home: 'Дом', electronics: 'Электроника' }
  return titles[category] || category
}
