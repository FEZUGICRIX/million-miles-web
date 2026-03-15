import Link from 'next/link'
import type { Car } from '../model/types'

interface CarCardProps {
	car: Car
}

export function CarCard({ car }: CarCardProps) {
	const formattedPrice = new Intl.NumberFormat('zh-CN', {
		style: 'currency',
		currency: car.currency || 'CNY',
		minimumFractionDigits: 0,
	}).format(car.price)

	const primaryImage = car.images[0] || '/placeholder-car.jpg'

	return (
		<Link
			href={`/cars/${car.id}`}
			className='group block overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md'
		>
			<div className='relative aspect-4/3 w-full overflow-hidden bg-gray-100'>
				<img
					src={primaryImage}
					alt={`${car.brand} ${car.model}`}
					className='object-cover transition-transform group-hover:scale-105'
					sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
				/>
			</div>

			<div className='p-4'>
				<h3 className='text-lg font-semibold text-gray-900'>
					{car.brand} {car.model}
				</h3>

				<div className='mt-2 flex items-center justify-between text-sm text-gray-600'>
					<span>{car.year}</span>
					<span>{car.mileage.toLocaleString('en-US')} km</span>
				</div>

				<div className='mt-3 text-xl font-bold text-gray-900'>{formattedPrice}</div>
			</div>
		</Link>
	)
}
