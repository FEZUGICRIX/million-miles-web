// TODO: поменять на реальные типы

export interface Car {
	id: string
	brand: string
	model: string
	year: number
	price: number
	mileage: number
	fuelType: 'PETROL' | 'DIESEL' | 'ELECTRIC' | 'HYBRID'
	transmission: 'MANUAL' | 'AUTOMATIC'
	bodyType: string
	color: string
	description: string | null
	imageUrl: string | null
	isAvailable: boolean
	createdAt: string
	updatedAt: string
}

export interface CarFilters {
	brand?: string
	minPrice?: number
	maxPrice?: number
	fuelType?: Car['fuelType']
	transmission?: Car['transmission']
	minYear?: number
	maxYear?: number
}
