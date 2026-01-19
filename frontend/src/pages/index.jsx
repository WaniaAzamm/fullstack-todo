/**
 * Home page for the Todo application
 */

import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-blue-900">
      <Head>
        <title>Todo App</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="inline-flex items-center justify-center p-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
              Welcome to the <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Todo Application</span>
            </h1>

            <p className="text-xl text-purple-200 mb-12 max-w-2xl mx-auto">
              Get started by signing in or creating an account to manage your tasks efficiently
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Link href="/signin" className="group relative bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 p-3 rounded-full bg-purple-600/20 group-hover:bg-purple-600/30 transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-300 group-hover:text-purple-200 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors duration-300">Sign In</h3>
                  <p className="text-purple-200 group-hover:text-purple-100 transition-colors duration-300">
                    Already have an account? Sign in here.
                  </p>
                </div>
              </Link>

              <Link href="/signup" className="group relative bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 p-3 rounded-full bg-blue-600/20 group-hover:bg-blue-600/30 transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-300 group-hover:text-blue-200 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">Sign Up</h3>
                  <p className="text-purple-200 group-hover:text-purple-100 transition-colors duration-300">
                    Create a new account to get started.
                  </p>
                </div>
              </Link>

              <Link href="/dashboard" className="group relative bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 p-3 rounded-full bg-indigo-600/20 group-hover:bg-indigo-600/30 transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-300 group-hover:text-indigo-200 transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors duration-300">Dashboard</h3>
                  <p className="text-purple-200 group-hover:text-purple-100 transition-colors duration-300">
                    View your todos and manage your tasks.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        <footer className="relative z-10 mt-16 py-6 text-center">
          <p className="text-purple-300">Todo Application &copy; {new Date().getFullYear()}</p>
        </footer>
      </div>
    </div>
  );
}