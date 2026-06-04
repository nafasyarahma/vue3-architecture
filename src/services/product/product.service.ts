import { http } from '@/services/http/http'
import type { ProductListResponse } from '@/types/product.types';

export async function getProducts(params: { limit: number; skip: number; search: string }) {
  const endpoint = params.search ? `/products/search?q=${params.search}` : '/products'

  const response = await http.get<ProductListResponse>(endpoint, {
    params: {
      limit: params.limit,
      skip: params.skip,
    },
  })

  return response.data
}
