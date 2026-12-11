'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, User, Settings, LayoutDashboard } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { logout, user } = useAuth();
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownRef]);

  const handleLink = (path) => {
    router.push(path);
    setIsOpen(false);
  };

  const handleLogout = () => {
    logout();
    router.push('/login'); // Redirect to login after logout
    setIsOpen(false);
  };

  // Placeholder for profile picture
  const ProfileIcon = () => {
    const userName = user?.name || 'User';
    const initial = userName.charAt(0).toUpperCase();

    return (
      <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold border-2 border-white/50">
        {initial}
      </div>
    );
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="block rounded-full overflow-hidden focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all"
      >
        <ProfileIcon />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-60 origin-top-right bg-white rounded-xl shadow-2xl border border-slate-200 z-50 overflow-hidden">
          <div className="flex flex-col">
            
            {/* User Info Header */}
            {user && (
              <div className="p-4 border-b border-slate-200 bg-slate-50">
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {user.name || 'User'}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {user.email || 'No email provided'}
                </p>
              </div>
            )}

            {/* Menu Items */}
            <div className="p-2">
              <button
                onClick={() => handleLink('/my-resumes')}
                className="w-full text-left flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
              >
                <LayoutDashboard size={16} />
                <span>My Resumes</span>
              </button>
              <button
                onClick={() => handleLink('/account-settings')}
                className="w-full text-left flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors"
              >
                <Settings size={16} />
                <span>Account Settings</span>
              </button>
            </div>
            
            {/* Logout */}
            <div className="p-2 border-t border-slate-200">
               <button
                onClick={handleLogout}
                className="w-full text-left flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}