import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// List of admin routes that need protection
const adminRoutes = [
  '/admin',
  '/admin/dashboard',
  '/admin/products',
  '/admin/orders',
  '/admin/customers',
  '/admin/settings',
];

// Owner's email address (replace with your email)
const OWNER_EMAIL = 'bxu9187@mavs.uta.edu';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the route is an admin route
  if (adminRoutes.some(route => pathname.startsWith(route))) {
    // Get the user from localStorage (this will be available in the client)
    const user = request.cookies.get('user')?.value;
    
    if (!user) {
      // Redirect to login if no user is found
      return NextResponse.redirect(new URL('/login', request.url));
    }

    try {
      const userData = JSON.parse(user);
      
      // Check if the user is the owner
      if (userData.email !== OWNER_EMAIL) {
        // Redirect to home page if not the owner
        return NextResponse.redirect(new URL('/', request.url));
      }
    } catch (error) {
      // Redirect to login if user data is invalid
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/admin/dashboard/:path*',
    '/admin/products/:path*',
    '/admin/orders/:path*',
    '/admin/customers/:path*',
    '/admin/settings/:path*',
  ],
}; 