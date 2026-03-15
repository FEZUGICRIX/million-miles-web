'use client'

import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/shared/ui'
import { CarDetailsCard } from '@/entities/car'
import { ImageGallery } from '@/features/car-gallery'
import type { Car } from '@/entities/car'

interface CarInfoProps {
	car: Car
}

export function CarInfo({ car }: CarInfoProps) {
	const router = useRouter()

	return (
		<div className='container mx-auto px-4 py-8'>
			{/* Back button */}
			<Button variant='ghost' onClick={() => router.push('/')} className='mb-6 gap-2'>
				<ArrowLeft className='h-4 w-4' />
				Back to Catalog
			</Button>

			{/* Main content grid */}
			<div className='grid gap-8 lg:grid-cols-2'>
				{/* Left column: Image gallery */}
				<div>
					<ImageGallery images={car.images} alt={`${car.brand} ${car.model}`} />
				</div>

				{/* Right column: Car details */}
				<div className='space-y-6'>
					<CarDetailsCard car={car} />

					{/* Source link */}
					{car.sourceUrl && (
						<a
							href={car.sourceUrl}
							target='_blank'
							rel='noopener noreferrer'
							className='inline-block text-sm text-blue-600 hover:underline'
						>
							View original listing →
						</a>
					)}
				</div>
			</div>
		</div>
	)
}
