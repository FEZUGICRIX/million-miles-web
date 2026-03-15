export enum SortOption {
	PRICE_ASC = 'price_asc',
	PRICE_DESC = 'price_desc',
	YEAR_DESC = 'year_desc',
	MILEAGE_ASC = 'mileage_asc',
}

export interface GetCarsQueryDto {
	page?: number
	limit?: number
	minPrice?: number
	maxPrice?: number
	sort?: SortOption
}

export interface Car {
	id: string
	externalId: string
	brand: string
	model: string
	year: number
	mileage: number
	price: number
	currency: string
	images: string[]
	sourceUrl: string
	details?: Record<string, string | number>
	createdAt: string
	updatedAt: string
}

export interface PaginatedResponse<T> {
	data: T[]
	meta: {
		total: number
		page: number
		lastPage: number
		hasNextPage: boolean
	}
}
