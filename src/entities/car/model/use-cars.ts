import { useQuery } from '@tanstack/react-query'
import { getCars, getCarById } from '../api/car-api'
import type { GetCarsQueryDto } from './types'

export function useCars(params: GetCarsQueryDto = {}) {
	return useQuery({
		queryKey: ['cars', params],
		queryFn: () => getCars(params),
	})
}

export function useCarById(id: string) {
	return useQuery({
		queryKey: ['car', id],
		queryFn: () => getCarById(id),
		enabled: !!id,
	})
}
