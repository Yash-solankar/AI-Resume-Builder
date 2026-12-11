'use client';
import { useRouter } from 'next/navigation';
import { FileText } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import ProfileDropdown from './ProfileDropdown'; // 1. Import the new dropdown

export default function Header() {
  const router = useRouter();
  const { isLoggedIn } = useAuth(); // 2. Get state from context

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white shadow-lg backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => router.push('/')}
          >
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold hidden sm:block">ResumeBuilder</span>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-3">
            {/* 3. Always-visible links */}
            <button
              className="px-4 py-2 text-sm font-medium hover:bg-white/10 rounded-lg transition-all"
              onClick={() => router.push('/templates')}
            >
              Templates
            </button>
            
            {isLoggedIn ? (
              <>
                {/* 4. "My Resumes" button */}
                <button
                  className="px-4 py-2 text-sm font-medium hover:bg-white/10 rounded-lg transition-all"
                  onClick={() => router.push('/my-resumes')}
                >
                  My Resumes
                </button>
                
                {/* 5. Replaced old buttons with the new dropdown */}
                <ProfileDropdown />
              </>
            ) : (
              <>
                {/* 6. Login/Signup remain the same */}
                <button
                  className="px-4 py-2 text-sm font-medium hover:bg-white/10 rounded-lg transition-all"
                  onClick={() => router.push('/login')}
                >
                  Login
                </button>
                <button
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-all shadow-lg hover:shadow-blue-500/50"
                  onClick={() => router.push('/signup')}
                >
                  Sign Up
                </button>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}