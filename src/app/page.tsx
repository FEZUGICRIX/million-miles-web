'use client'

import { useSession } from '@/entities/session'
import { CarCatalog } from '@/widgets/car-catalog'

export default function Home() {
	const { isLoading } = useSession()

	if (isLoading) {
		return (
			<div className='flex min-h-screen items-center justify-center'>
				<p className='text-muted-foreground'>Loading...</p>
			</div>
		)
	}

	return <CarCatalog />
}
