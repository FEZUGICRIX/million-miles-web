import { Skeleton } from '@/shared/ui'

export function CarInfoSkeleton() {
	return (
		<div className='container mx-auto px-4 py-8'>
			{/* Back button skeleton */}
			<Skeleton className='mb-6 h-10 w-40' />

			{/* Main content grid */}
			<div className='grid gap-8 lg:grid-cols-2'>
				{/* Left column: Image gallery skeleton */}
				<div className='space-y-4'>
					<Skeleton className='aspect-video w-full rounded-lg' />
					<div className='grid grid-cols-6 gap-2'>
						{Array.from({ length: 6 }).map((_, i) => (
							<Skeleton key={i} className='aspect-video rounded-md' />
						))}
					</div>
				</div>

				{/* Right column: Car details skeleton */}
				<div className='space-y-6'>
					<div className='space-y-2'>
						<Skeleton className='h-10 w-3/4' />
						<Skeleton className='h-10 w-1/2' />
					</div>
					<div className='flex gap-3'>
						<Skeleton className='h-16 w-24' />
						<Skeleton className='h-16 w-32' />
					</div>
					<Skeleton className='h-6 w-48' />
				</div>
			</div>

			{/* Technical specifications skeleton */}
			<div className='mt-8'>
				<Skeleton className='h-96 w-full rounded-lg' />
			</div>
		</div>
	)
}
