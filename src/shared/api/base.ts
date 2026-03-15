import axios from 'axios'
import { authTokens } from './auth-tokens'

export const apiClient = axios.create({
	baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4200',
	headers: {
		'Content-Type': 'application/json',
	},
})

// Interceptor to attach JWT token from cookies
apiClient.interceptors.request.use(
	(config) => {
		const token = authTokens.getToken()
		if (token) {
			config.headers.Authorization = `Bearer ${token}`
		}
		return config
	},
	(error) => {
		return Promise.reject(error)
	},
)

// Interceptor to handle 401 Unauthorized
apiClient.interceptors.response.use(
	(response) => response,
	(error) => {
		if (error.response?.status === 401) {
			authTokens.removeToken()
			if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
				window.location.href = '/login'
			}
		}
		return Promise.reject(error)
	},
)
