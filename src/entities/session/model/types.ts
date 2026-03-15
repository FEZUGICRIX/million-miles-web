export interface User {
	id: string
	username: string
	email?: string
}

export interface SessionState {
	user: User | null
	isAuthenticated: boolean
}
