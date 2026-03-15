'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { apiClient, authTokens } from '@/shared/api'
import type { LoginFormData } from './schema'

interface LoginResponse {
	access_token: string
	user: {
		id: string
		username: string
		email?: string
	}
}

async function loginUser(credentials: LoginFormData): Promise<LoginResponse> {
	const { data } = await apiClient.post<LoginResponse>('/auth/login', credentials)
	return data
}

export function useLogin() {
	const router = useRouter()
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: loginUser,
		onSuccess: (data) => {
			authTokens.setToken(data.access_token)
			queryClient.invalidateQueries({ queryKey: ['session'] })
			router.push('/')
		},
	})
}
