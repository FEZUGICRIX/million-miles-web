import { apiClient } from '@/shared/api'
import type { Car, GetCarsQueryDto, PaginatedResponse } from '../model/types'

export async function getCars(params: GetCarsQueryDto = {}): Promise<PaginatedResponse<Car>> {
	const response = await apiClient.get<PaginatedResponse<Car>>('/cars', { params })
	return response.data
}

export async function getCarById(id: string): Promise<Car> {
	const response = await apiClient.get<Car>(`/cars/${id}`)
	return response.data
}
