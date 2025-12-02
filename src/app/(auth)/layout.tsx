// app/(auth)/layout.tsx
import { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-8">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 bg-emerald-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-xl">F</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">FAAN</span>
            </div>
          </div>

          {/* Form Content */}
          {children}

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Powered by{' '}
              <span className="font-medium text-emerald-600">FAAN Tech</span>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Promo */}
      <div className="hidden lg:flex lg:w-1/2 bg-emerald-50 items-center justify-center p-12 relative overflow-hidden">
        <div className="max-w-md z-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Generate receipt in a few clicks
          </h2>

          {/* Mock Receipt Preview */}
          <div className="bg-white rounded-lg shadow-xl p-6 mt-8 relative">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-emerald-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="font-bold text-gray-900">FAAN</span>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>⌂ Home</span>
                <span className="text-right">Hello, John Italume<br/><span className="text-xs">john@email.com</span></span>
              </div>
              
              <div className="border-t border-gray-200 pt-3 space-y-2 text-gray-600">
                <div>⟲ History</div>
                <div>⊞ Audit log</div>
                <div>⇄ BC data sync</div>
                <div>👤 User management</div>
                <div>⚙ Settings</div>
              </div>

              <div className="border-t border-gray-200 pt-3">
                <div className="flex gap-2">
                  <button className="flex-1 bg-emerald-500 text-white py-2 px-4 rounded text-xs font-medium">
                    Generate
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Receipt Icon */}
          <div className="absolute bottom-8 right-8 opacity-20">
            <svg width="120" height="120" viewBox="0 0 24 24" fill="none" className="text-emerald-600">
              <path d="M9 12h6m-6 4h6m-6-8h6m-9 14h12a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" 
                    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 to-transparent opacity-50"></div>
      </div>
    </div>
  );
}
