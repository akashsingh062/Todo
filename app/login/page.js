"use client"
import React from 'react'
import Link from 'next/link'
import axios from 'axios'
import { useRouter } from 'next/navigation'

const LoginPage = () => {
    const router = useRouter();

    const handleSubmit = async(e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        const res = await axios.post('/api/auth/login', { email, password });
        if (res.data.token) {
            localStorage.setItem('auth_token', res.data.token);
            window.location.href = '/create';
        }
    }
  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
                    Welcome Back
                </h1>
                <p className="text-foreground opacity-60 text-sm font-medium">
                    Log in to your account to continue
                </p>
            </div>
            
            <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                    <label className="block text-sm font-medium text-foreground opacity-80 mb-1 ml-1" htmlFor="email">
                        Email Address
                    </label>
                    <input 
                        type="email" 
                        name="email" 
                        id="email" 
                        placeholder="you@example.com"
                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-foreground placeholder-white/30"
                    />
                </div>
                <div>
                    <div className="flex justify-between items-center mb-1 ml-1">
                        <label className="block text-sm font-medium text-foreground opacity-80" htmlFor="password">
                            Password
                        </label>
                        
                    </div>
                    <input 
                        type="password" 
                        name="password" 
                        id="password" 
                        placeholder="••••••••"
                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-foreground placeholder-white/30"
                    />
                </div>
                
                <div className="pt-4">
                    <button type="submit" className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-bold py-3 rounded-xl shadow-[0_4px_15px_rgba(79,172,254,0.3)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(79,172,254,0.5)] transition-all duration-300">
                        Log In
                    </button>
                </div>
            </form>
            
            <div className="mt-6 text-center text-sm">
                <span className="text-foreground opacity-60">Don&apos;t have an account? </span>
                <Link href="/signup" className="text-cyan-400 font-medium hover:text-blue-400 transition-colors">
                    Sign up here
                </Link>
            </div>
        </div>
    </div>
  )
}

export default LoginPage