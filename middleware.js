import { NextResponse } from 'next/server'

export function middleware(request) {
    const token = request.cookies.get("auth_token")?.value
    const path = request.nextUrl.pathname

    const isPublicPath = path === '/login' || path === '/signup' || path === '/register'

    if (isPublicPath && token) {
        return NextResponse.redirect(new URL('/', request.url))
    }

    if ((path.startsWith('/api/todo') || path.startsWith('/create')) && !token) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: [
        '/api/todo/:path*',
        '/create/:path*',
        '/login',
        '/signup',
        '/register'
    ],
}