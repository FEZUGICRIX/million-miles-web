'use client'

import { useCars, CarCard } from '@/entities/car'
import { CarFilters } from '@/features/car-filters'
import { Pagination } from '@/shared/ui'
import { useFilters } from '@/features/car-filters'

export function CarCatalog() {
	const { filters, updateFilters, isPending: isFilterPending } = useFilters()
	const { data, isLoading, isError, error } = useCars(filters)

	const isPending = isFilterPending || isLoading

	return (
		<div className='container mx-auto px-4 py-8'>
			<div className='grid gap-6 lg:grid-cols-[280px_1fr]'>
				{/* Filters sidebar */}
				<aside className='lg:sticky lg:top-4 lg:h-fit'>
					<CarFilters />
				</aside>

				{/* Main content */}
				<main>
					{/* Loading state */}
					{isPending && (
						<div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
							{Array.from({ length: 12 }).map((_, i) => (
								<div key={i} className='h-80 animate-pulse rounded-lg bg-gray-200' />
							))}
						</div>
					)}

					{/* Error state */}
					{isError && !isPending && (
						<div className='rounded-lg border border-red-200 bg-red-50 p-6 text-center'>
							<p className='text-red-800'>Load error: {error?.message || 'Unknown error'}</p>
						</div>
					)}

					{/* Empty state */}
					{data && data.data.length === 0 && !isPending && (
						<div className='rounded-lg border border-gray-200 bg-gray-50 p-12 text-center'>
							<p className='text-lg text-gray-600'>No cars found with current filters</p>
						</div>
					)}

					{/* Success state */}
					{data && data.data.length > 0 && !isPending && (
						<>
							<div className='mb-4 text-sm text-gray-600'>Found: {data.meta.total} cars</div>

							<div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
								{data.data.map((car) => (
									<CarCard key={car.id} car={car} />
								))}
							</div>

							{data.meta.lastPage > 1 && (
								<div className='mt-8'>
									<Pagination
										currentPage={data.meta.page}
										lastPage={data.meta.lastPage}
										hasNextPage={data.meta.hasNextPage}
										onPageChange={(page) => updateFilters({ page })}
										isPending={isPending}
									/>
								</div>
							)}
						</>
					)}
				</main>
			</div>
		</div>
	)
}
