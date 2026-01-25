/**
 * Home page for the Todo application
 */

import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Head>
        <title>Todo Pro</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <div className="inline-flex items-center justify-center p-4 rounded-full bg-gray-900 border border-gray-800 mb-8">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Welcome to <span className="text-indigo-400">Todo Pro</span>
          </h1>

          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Professional task management designed for productivity and efficiency
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Link href="/signin" className="card bg-gray-900 border border-gray-800 rounded-xl p-8 hover:bg-gray-800 transition-all duration-300 hover:transform hover:scale-105">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 p-3 rounded-full bg-gray-800 border border-gray-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Sign In</h3>
                <p className="text-gray-400">
                  Access your existing account and tasks.
                </p>
              </div>
            </Link>

            <Link href="/signup" className="card bg-gray-900 border border-gray-800 rounded-xl p-8 hover:bg-gray-800 transition-all duration-300 hover:transform hover:scale-105">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 p-3 rounded-full bg-gray-800 border border-gray-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Sign Up</h3>
                <p className="text-gray-400">
                  Create a new account to get started.
                </p>
              </div>
            </Link>

            <Link href="/dashboard" className="card bg-gray-900 border border-gray-800 rounded-xl p-8 hover:bg-gray-800 transition-all duration-300 hover:transform hover:scale-105">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 p-3 rounded-full bg-gray-800 border border-gray-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Dashboard</h3>
                <p className="text-gray-400">
                  Access your dashboard and tasks.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      <footer className="py-8 text-center border-t border-gray-800">
        <p className="text-gray-500">Todo Pro &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}