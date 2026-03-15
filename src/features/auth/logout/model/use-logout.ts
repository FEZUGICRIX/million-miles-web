'use client'

import { useRouter } from 'next/navigation'
import { authTokens } from '@/shared/api'
import { useSession } from '@/entities/session'

export function useLogout() {
	const router = useRouter()
	const { invalidateSession } = useSession()

	const logout = () => {
		authTokens.removeToken()
		invalidateSession()
		router.push('/login')
	}

	return { logout }
}
