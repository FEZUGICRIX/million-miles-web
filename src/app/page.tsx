'use client'

import { useSession } from '@/entities/session'
import { LogoutButton } from '@/features/auth/logout'

export default function Home() {
	const { user, isAuthenticated, isLoading } = useSession()

	console.log(user)

	if (isLoading) {
		return (
			<div className='flex min-h-screen items-center justify-center'>
				<p className='text-muted-foreground'>Loading...</p>
			</div>
		)
	}

	return (
		<div className='flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black'>
			<main className='flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start'>
				<div className='w-full space-y-6'>
					<div className='flex items-center justify-between'>
						<h1 className='text-3xl font-bold'>Dashboard</h1>
						<LogoutButton />
					</div>

					{isAuthenticated && user ? (
						<div className='space-y-2'>
							<p className='text-lg'>
								Welcome back, <span className='font-semibold'>{user.username}</span>!
							</p>
							{user.email && <p className='text-muted-foreground'>{user.email}</p>}
						</div>
					) : (
						<p className='text-muted-foreground'>Not authenticated</p>
					)}
				</div>
			</main>
		</div>
	)
}
