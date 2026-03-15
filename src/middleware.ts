import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const publicRoutes = ['/login']

export function middleware(request: NextRequest) {
	const token = request.cookies.get('auth_token')?.value
	const { pathname } = request.nextUrl

	const isPublicRoute = publicRoutes.includes(pathname)

	// Redirect to login if no token and trying to access protected route
	if (!token && !isPublicRoute) {
		const loginUrl = new URL('/login', request.url)
		return NextResponse.redirect(loginUrl)
	}

	// Redirect to home if token exists and trying to access login page
	if (token && pathname === '/login') {
		const homeUrl = new URL('/', request.url)
		return NextResponse.redirect(homeUrl)
	}

	return NextResponse.next()
}

export const config = {
	matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
}
