'use client'

import { useEffect, useState } from 'react'
import { useDebouncedCallback } from 'use-debounce'

interface PriceRangeProps {
	minPrice?: number
	maxPrice?: number
	onChange: (min: number | undefined, max: number | undefined) => void
}

export function PriceRange({ minPrice, maxPrice, onChange }: PriceRangeProps) {
	const [localMin, setLocalMin] = useState(minPrice?.toString() || '')
	const [localMax, setLocalMax] = useState(maxPrice?.toString() || '')

	const debouncedOnChange = useDebouncedCallback((min: string, max: string) => {
		const minValue = min ? Number(min) : undefined
		const maxValue = max ? Number(max) : undefined
		onChange(minValue, maxValue)
	}, 500)

	useEffect(() => {
		setLocalMin(minPrice?.toString() || '')
		setLocalMax(maxPrice?.toString() || '')
	}, [minPrice, maxPrice])

	const handleMinChange = (value: string) => {
		setLocalMin(value)
		debouncedOnChange(value, localMax)
	}

	const handleMaxChange = (value: string) => {
		setLocalMax(value)
		debouncedOnChange(localMin, value)
	}

	return (
		<div className='flex flex-col gap-2'>
			<label className='text-sm font-medium text-gray-700'>Price, ¥</label>
			<div className='flex gap-2'>
				<input
					type='number'
					placeholder='From'
					value={localMin}
					onChange={(e) => handleMinChange(e.target.value)}
					className='w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'
				/>
				<input
					type='number'
					placeholder='To'
					value={localMax}
					onChange={(e) => handleMaxChange(e.target.value)}
					className='w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'
				/>
			</div>
		</div>
	)
}
