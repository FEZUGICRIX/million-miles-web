'use client'

import { useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/shared/api'
import type { User } from './types'

const SESSION_QUERY_KEY = ['session'] as const

async function fetchSession(): Promise<User | null> {
	try {
		const { data } = await apiClient.get<User>('/auth/me')
		return data
	} catch (error) {
		return null
	}
}

export function useSession() {
	const queryClient = useQueryClient()

	const { data: user, isLoading } = useQuery({
		queryKey: SESSION_QUERY_KEY,
		queryFn: fetchSession,
		staleTime: 5 * 60 * 1000, // 5 minutes
		retry: false,
	})

	const invalidateSession = () => {
		queryClient.invalidateQueries({ queryKey: SESSION_QUERY_KEY })
	}

	return {
		user: user ?? null,
		isAuthenticated: !!user,
		isLoading,
		invalidateSession,
	}
}
