'use client'

import { Button } from '@/shared/ui'
import { useLogout } from '../model'

interface LogoutButtonProps {
	variant?: 'default' | 'outline' | 'ghost' | 'destructive'
	size?: 'default' | 'sm' | 'lg' | 'icon'
	className?: string
}

export function LogoutButton({
	variant = 'outline',
	size = 'default',
	className,
}: LogoutButtonProps) {
	const { logout } = useLogout()

	return (
		<Button variant={variant} size={size} onClick={logout} className={className}>
			Logout
		</Button>
	)
}
