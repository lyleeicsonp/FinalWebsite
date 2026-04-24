import React from 'react';

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      {/* Container */}
      <div className="w-full max-w-[450px] bg-white border border-gray-300 rounded-lg p-8 sm:p-12 md:p-16">
        
        {/* Google Logo */}
        <div className="flex justify-start mb-4">
          <svg viewBox="0 0 24 24" className="w-10 h-10" aria-label="Google">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.19 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-normal text-gray-800 mb-2">Sign in</h1>
        <p className="text-gray-700 mb-8">to continue to Gmail</p>

        {/* Input */}
        <input
          type="email"
          placeholder="Email or phone"
          className="w-full border border-gray-300 rounded p-3 mb-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <a href="#" className="text-blue-600 font-medium text-sm hover:underline block mb-8">
          Forgot email?
        </a>

        {/* Helper Text */}
        <p className="text-sm text-gray-600 mb-10">
          Not your computer? Use Guest mode to sign in privately. 
          <a href="#" className="text-blue-600 font-medium hover:underline ml-1">Learn more about using Guest mode</a>
        </p>

        {/* Footer Buttons */}
        <div className="flex justify-between items-center">
          <button className="text-blue-600 font-medium text-sm hover:bg-blue-50 px-3 py-2 rounded">
            Create account
          </button>
          <button className="bg-blue-600 text-white font-medium px-6 py-2 rounded hover:bg-blue-700">
            Next
          </button>
        </div>
      </div>
      
      {/* Small Legal Links Footer */}
      <div className="fixed bottom-4 left-4 flex gap-6 text-sm text-gray-600">
        <span>English (United States)</span>
        <a href="#" className="hover:underline">Help</a>
        <a href="#" className="hover:underline">Privacy</a>
        <a href="#" className="hover:underline">Terms</a>
      </div>
    </div>
  );
}