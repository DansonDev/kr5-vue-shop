const base = import.meta.env.BASE_URL

export async function getProducts() {
  const response = await fetch(base + 'products.json')
  if (!response.ok) throw new Error('Не удалось загрузить товары.')

  const products = await response.json()
  if (!Array.isArray(products)) throw new Error('Не удалось прочитать список товаров.')

  return products.map((product) => ({
    ...product,
    image: product.image ? base + product.image : '',
  }))
}

export async function getProductById(id) {
  const products = await getProducts()
  return products.find((product) => product.id === Number(id))
}
