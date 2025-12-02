"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
// import { ProtectedRoute } from '@/components/ProtectedRoute';
// import { useAuthStatus, useLogout } from '@/features/auth/hooks/useAuth';

const navigation = [
  { name: "Home", href: "/dashboard", icon: "🏠" },
  { name: "History", href: "/history", icon: "🔄" },
  { name: "Audit log", href: "/audit-log", icon: "📋" },
  { name: "BC data sync", href: "/bc-data-sync", icon: "🔄" },
  { name: "User management", href: "/user-management", icon: "👥" },
  { name: "Settings", href: "/settings", icon: "⚙️" },
];

function AppLayoutContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  //   const { user } = useAuthStatus();
  //   const logout = useLogout();
  const user = { firstName: "John", lastName: "Doe", email: "6Mz0f@example.com" };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64 border-r border-gray-200 bg-white">
          {/* Logo */}
          <div className="flex items-center h-16 px-6 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-emerald-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="text-xl font-bold text-gray-900">FAAN</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`
                    flex items-center px-4 py-3 text-sm font-medium rounded-lg
                    transition-colors duration-150
                    ${isActive ? "bg-emerald-50 text-emerald-700" : "text-gray-700 hover:bg-gray-50"}
                  `}
                >
                  <span className="mr-3 text-base">{item.icon}</span>
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                <span className="text-emerald-700 font-medium text-sm">
                  {user?.firstName?.[0]}
                  {user?.lastName?.[0]}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs text-gray-500 truncate">{user?.email}</p>
              </div>
            </div>
            <button
              //   onClick={() => logout.mutate()}
              //   disabled={logout.isPending}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 w-full"
            >
              <span>↪</span>
              {/* <span>{logout.isPending ? 'Logging out...' : 'Logout'}</span> */}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-20">
        <nav className="flex justify-around">
          {navigation.slice(0, 5).map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  flex flex-col items-center py-2 px-3 text-xs font-medium
                  ${isActive ? "text-emerald-600" : "text-gray-600 hover:text-gray-900"}
                `}
              >
                <span className="text-xl mb-1">{item.icon}</span>
                <span className="truncate">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8 pb-20 md:pb-8">{children}</div>
      </main>
    </div>
  );
}

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    // <ProtectedRoute>
    //   <AppLayoutContent>{children}</AppLayoutContent>
    // </ProtectedRoute>
    <AppLayoutContent>{children}</AppLayoutContent>
  );
}
