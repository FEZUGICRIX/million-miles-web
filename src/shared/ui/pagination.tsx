'use client'

import { Button } from './button'

interface PaginationProps {
	currentPage: number
	lastPage: number
	hasNextPage: boolean
	onPageChange: (page: number) => void
	isPending?: boolean
}

export function Pagination({
	currentPage,
	lastPage,
	hasNextPage,
	onPageChange,
	isPending,
}: PaginationProps) {
	const pages = generatePageNumbers(currentPage, lastPage)

	return (
		<div className='flex items-center justify-center gap-2'>
			<Button
				variant='outline'
				size='sm'
				onClick={() => onPageChange(currentPage - 1)}
				disabled={currentPage === 1 || isPending}
			>
				Back
			</Button>

			<div className='flex gap-1'>
				{pages.map((page, index) =>
					page === '...' ? (
						<span key={`ellipsis-${index}`} className='px-2 py-1 text-gray-500'>
							...
						</span>
					) : (
						<Button
							key={page}
							variant={page === currentPage ? 'default' : 'outline'}
							size='sm'
							onClick={() => onPageChange(page as number)}
							disabled={isPending}
						>
							{page}
						</Button>
					),
				)}
			</div>

			<Button
				variant='outline'
				size='sm'
				onClick={() => onPageChange(currentPage + 1)}
				disabled={!hasNextPage || isPending}
			>
				Forward
			</Button>
		</div>
	)
}

function generatePageNumbers(current: number, total: number): (number | string)[] {
	if (total <= 7) {
		return Array.from({ length: total }, (_, i) => i + 1)
	}

	if (current <= 3) {
		return [1, 2, 3, 4, '...', total]
	}

	if (current >= total - 2) {
		return [1, '...', total - 3, total - 2, total - 1, total]
	}

	return [1, '...', current - 1, current, current + 1, '...', total]
}
