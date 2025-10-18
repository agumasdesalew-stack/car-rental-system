import { Outlet } from '@tanstack/react-router';
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';
import { Car, Home } from 'lucide-react';
import { Button } from './ui/button';
import { Link } from '@tanstack/react-router';

export function Root() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Car className="h-6 w-6 text-blue-600" />
            <h1 className="text-xl font-bold">Car Rental</h1>
          </div>
          <nav className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-1 text-gray-600 hover:text-blue-600">
              <Home className="h-5 w-5" />
              <span>Home</span>
            </Link>
            <SignedIn>
              <UserButton />
            </SignedIn>
            <SignedOut>
              <SignInButton>
                <Button>Sign In</Button>
              </SignInButton>
            </SignedOut>
          </nav>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
}