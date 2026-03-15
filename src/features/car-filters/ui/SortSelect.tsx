'use client'

import { SortOption } from '@/entities/car'

interface SortSelectProps {
	value?: SortOption
	onChange: (value: SortOption | undefined) => void
}
const sortLabels: Record<SortOption, string> = {
	[SortOption.PRICE_ASC]: 'Price: ascending',
	[SortOption.PRICE_DESC]: 'Price: descending',
	[SortOption.YEAR_DESC]: 'Year: newest first',
	[SortOption.MILEAGE_ASC]: 'Mileage: ascending',
}

export function SortSelect({ value, onChange }: SortSelectProps) {
	return (
		<div className='flex flex-col gap-2'>
			<label htmlFor='sort' className='text-sm font-medium text-gray-700'>
				Sort
			</label>
			<select
				id='sort'
				value={value || ''}
				onChange={(e) => onChange((e.target.value as SortOption) || undefined)}
				className='rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500'
			>
				<option value=''>Default</option>
				{Object.entries(sortLabels).map(([key, label]) => (
					<option key={key} value={key}>
						{label}
					</option>
				))}
			</select>
		</div>
	)
}
