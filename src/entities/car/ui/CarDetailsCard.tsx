import type { Car } from '../model/types'
import { formatCurrency, formatNumber } from '@/shared/lib'

interface CarDetailsCardProps {
	car: Car
}

export function CarDetailsCard({ car }: CarDetailsCardProps) {
	return (
		<div className='space-y-6'>
			{/* Title and Price */}
			<div className='space-y-2'>
				<h1 className='text-3xl font-bold text-gray-900'>
					{car.brand} {car.model}
				</h1>
				<p className='text-3xl font-bold text-blue-600'>
					{formatCurrency(car.price, car.currency)}
				</p>
			</div>

			{/* Key specs as badges */}
			<div className='flex flex-wrap gap-3'>
				<div className='rounded-lg bg-gray-100 px-4 py-2'>
					<div className='text-xs text-gray-600'>Year</div>
					<div className='text-lg font-semibold text-gray-900'>{car.year}</div>
				</div>
				<div className='rounded-lg bg-gray-100 px-4 py-2'>
					<div className='text-xs text-gray-600'>Mileage</div>
					<div className='text-lg font-semibold text-gray-900'>{formatNumber(car.mileage)} km</div>
				</div>
			</div>
		</div>
	)
}
