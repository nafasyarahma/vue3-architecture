import { ref, watch } from 'vue'
import { getProducts } from '@/services/product/product.service'
import type {
  Product
} from '@/types/product.types'

export function useProducts() {
  const products = ref<Product[]>([])
  const loading = ref(false)
  const error = ref('')
  const search = ref('')
  const currentPage = ref(1)
  const limit = 10
  const total = ref(0)

  async function fetchProducts() {
    try {
      loading.value = true
      error.value = ''
      const skip = (currentPage.value - 1) * limit

      const response = await getProducts({ limit, skip, search: search.value })

      products.value = response.products
      total.value = response.total
    } catch (error: any) {
      error.value = error.message || 'Failed fetch'
    } finally {
      loading.value = false
    }
  }

  watch(search, () => {
    currentPage.value = 1
    fetchProducts()
  })

  watch(currentPage, () => {
    fetchProducts()
  })

  fetchProducts()

  return {
    products,
    loading,
    error,
    search,
    currentPage,
    total,
    fetchProducts,
  }
}
