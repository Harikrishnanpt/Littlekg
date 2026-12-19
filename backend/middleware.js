import { NextResponse } from 'next/server';

export function middleware(request) {
    // 1. Get the origin of the request
    const origin = request.headers.get('origin');
    const allowedOrigin = 'http://localhost:5173';

    // 2. Performance: Handle CORS preflight request
    if (request.method === 'OPTIONS') {
        const response = new NextResponse(null, { status: 200 });
        
        // Add headers for the preflight request
        response.headers.set('Access-Control-Allow-Origin', allowedOrigin);
        response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Date, X-Api-Version');
        response.headers.set('Access-Control-Allow-Credentials', 'true');
        response.headers.set('Access-Control-Max-Age', '86400'); // Cache for 24 hours
        
        return response;
    }

    // 3. Handle actual request
    const response = NextResponse.next();

    // Add CORS headers to the existing response
    if (origin === allowedOrigin) {
        response.headers.set('Access-Control-Allow-Origin', allowedOrigin);
        response.headers.set('Access-Control-Allow-Credentials', 'true');
    }

    return response;
}

// Specify which paths this middleware should run on
export const config = {
    matcher: '/api/:path*',
};
