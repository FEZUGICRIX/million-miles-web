// TODO: поменять типы на типы данных пользвателя

export interface User {
	id: string
	email: string
	name: string | null
	role: 'USER' | 'ADMIN'
	createdAt: string
	updatedAt: string
}

export interface AuthUser {
	user: User
	token: string
}
