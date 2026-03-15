import Cookies from 'js-cookie'

const TOKEN_KEY = 'auth_token'

export const authTokens = {
	setToken(token: string): void {
		Cookies.set(TOKEN_KEY, token, {
			secure: process.env.NODE_ENV === 'production',
			sameSite: 'strict',
			expires: 1, // 1 day
		})
	},

	getToken(): string | undefined {
		return Cookies.get(TOKEN_KEY)
	},

	removeToken(): void {
		Cookies.remove(TOKEN_KEY)
	},
}
