import { useQuery } from '@tanstack/react-query'
import { api } from '../lib/api.js'

export function useHomeContent() {
  return useQuery({ queryKey: ['home'], queryFn: () => api.get('/public/home').then((r) => r.data) })
}
