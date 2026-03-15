'use client'

import { useSession } from '@/entities/session'
import { LogoutButton } from '@/features/auth/logout'

export function Header() {
	const { user, isAuthenticated } = useSession()

	return (
		<header className='border-b border-gray-200 bg-white'>
			<div className='container mx-auto flex items-center justify-between px-4 py-4'>
				<h1 className='text-2xl font-bold text-gray-900'>Car Catalog</h1>
				<div className='flex items-center gap-4'>
					{isAuthenticated && user && (
						<span className='text-sm text-gray-600'>{user.username}</span>
					)}
					<LogoutButton />
				</div>
			</div>
		</header>
	)
}
