import api from '@/helper/axios'
import { Product } from '@/apis/product.model'
import { useQuery } from '@tanstack/react-query'

export const useProducts = () => {
  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      const response = await api.get<Product[]>('/products')
      return response.data ?? []
    },
    initialData: []
  })
}
