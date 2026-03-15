'use client'

import { useParams } from 'next/navigation'
import { useCarById } from '@/entities/car'
import { CarInfo, CarInfoSkeleton } from '@/widgets/car-info'

export default function CarDetailsPage() {
	const params = useParams()
	const id = params.id as string

	const { data: car, isLoading, isError } = useCarById(id)

	if (isLoading) {
		return <CarInfoSkeleton />
	}

	if (isError || !car) {
		return (
			<div className='container mx-auto px-4 py-16'>
				<div className='mx-auto max-w-md text-center'>
					<h1 className='mb-4 text-4xl font-bold text-gray-900'>404</h1>
					<p className='mb-8 text-lg text-gray-600'>Car not found</p>
					<a
						href='/'
						className='inline-block rounded-lg bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700'
					>
						Back to Catalog
					</a>
				</div>
			</div>
		)
	}

	return <CarInfo car={car} />
}
