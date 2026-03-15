'use client'

import { PriceRange } from './PriceRange'
import { SortSelect } from './SortSelect'
import { useFilters } from '../model/use-filters'
import type { SortOption } from '@/entities/car'

export function CarFilters() {
	const { filters, updateFilters, resetFilters, isPending } = useFilters()

	return (
		<div className='rounded-lg border border-gray-200 bg-white p-4 shadow-sm'>
			<div className='mb-4 flex items-center justify-between'>
				<h2 className='text-lg font-semibold text-gray-900'>Filters</h2>
				<button
					onClick={resetFilters}
					disabled={isPending}
					className='text-sm text-blue-600 hover:text-blue-700 disabled:text-gray-400'
				>
					Reset
				</button>
			</div>

			<div className='space-y-4'>
				<PriceRange
					minPrice={filters.minPrice}
					maxPrice={filters.maxPrice}
					onChange={(minPrice, maxPrice) => updateFilters({ minPrice, maxPrice })}
				/>

				<SortSelect
					value={filters.sort}
					onChange={(sort) => updateFilters({ sort: sort as SortOption })}
				/>
			</div>
		</div>
	)
}
