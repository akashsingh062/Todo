"use client"
import { isLoggedIn } from '@/components/isLoggedIn'
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import axios from 'axios'
import { usePathname } from 'next/navigation'

const Navbar = () => {
    const [loggedIn, setLoggedIn] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    const handleLogout = async () => {
        const res = await axios.get("/api/auth/logout");
        console.log(res.data);
        localStorage.removeItem('auth_token');
        setLoggedIn(false);
        setIsMenuOpen(false);
        window.location.href = '/login';
    }

    useEffect(() => {
        setLoggedIn(isLoggedIn());
        setIsMenuOpen(false);
    }, [pathname]);

    return (
        <nav className="flex flex-wrap justify-between items-center px-8 py-4 bg-white/5 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
            <Link href="/" className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent tracking-tight hover:scale-105 transition-transform duration-300">
                Your Todo
            </Link>

            <button 
                className="md:hidden p-2 text-foreground focus:outline-none"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle navigation menu"
            >
                {isMenuOpen ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                    </svg>
                )}
            </button>

            <ul className="hidden md:flex list-none gap-8 m-0 p-0">
                <li>
                    <Link href='/' className="group relative text-base font-medium text-foreground py-2 transition-colors duration-300 opacity-80 hover:text-blue-400 hover:opacity-100">
                        Home
                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 group-hover:w-full rounded-full"></span>
                    </Link>
                </li>
                <li>
                    <Link href='/about' className="group relative text-base font-medium text-foreground py-2 transition-colors duration-300 opacity-80 hover:text-blue-400 hover:opacity-100">
                        About
                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 group-hover:w-full rounded-full"></span>
                    </Link>
                </li>
                <li>
                    <Link href={loggedIn ? '/create' : '/login'} className="group relative text-base font-medium text-foreground py-2 transition-colors duration-300 opacity-80 hover:text-blue-400 hover:opacity-100">
                        Todo
                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 group-hover:w-full rounded-full"></span>
                    </Link>
                </li>
            </ul>

            {
                !loggedIn ?
                    (<div className="hidden md:flex gap-4 items-center">
                        <Link href='/login' className="text-sm font-semibold text-foreground px-5 py-2 rounded-lg transition-all duration-300 border border-transparent hover:bg-white/10 hover:border-white/20">
                            Login
                        </Link>
                        <Link href='/signup' className="text-sm font-semibold text-white px-5 py-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg transition-all duration-300 shadow-[0_4px_15px_rgba(79,172,254,0.4)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(79,172,254,0.6)]">
                            Signup
                        </Link>
                    </div>)
                    :
                    (<div className="hidden md:flex gap-4 items-center">
                        <Link href='/login' className="text-sm font-semibold text-foreground px-5 py-2 rounded-lg transition-all duration-300 border border-transparent hover:bg-white/10 hover:border-white/20" onClick={handleLogout}>
                            Logout
                        </Link>
                    </div>)

            }

            {isMenuOpen && (
                <div className="md:hidden w-full mt-4 flex flex-col gap-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-lg p-4 transition-all duration-300 animate-in fade-in slide-in-from-top-4">
                    <ul className="flex flex-col list-none gap-4 m-0 p-0">
                        <li>
                            <Link href='/' className="block text-base font-medium text-foreground py-2 transition-colors duration-300 opacity-80 hover:text-blue-400 hover:opacity-100" onClick={() => setIsMenuOpen(false)}>
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href='/about' className="block text-base font-medium text-foreground py-2 transition-colors duration-300 opacity-80 hover:text-blue-400 hover:opacity-100" onClick={() => setIsMenuOpen(false)}>
                                About
                            </Link>
                        </li>
                        <li>
                            <Link href={loggedIn ? '/create' : '/login'} className="block text-base font-medium text-foreground py-2 transition-colors duration-300 opacity-80 hover:text-blue-400 hover:opacity-100" onClick={() => setIsMenuOpen(false)}>
                                Todo
                            </Link>
                        </li>
                    </ul>
                    
                    <div className="w-full h-[1px] bg-white/10 my-2"></div>
                    
                    {!loggedIn ? (
                        <div className="flex flex-col gap-3">
                            <Link href='/login' className="text-center text-sm font-semibold text-foreground px-5 py-3 rounded-lg transition-all duration-300 border border-white/10 hover:bg-white/10" onClick={() => setIsMenuOpen(false)}>
                                Login
                            </Link>
                            <Link href='/signup' className="text-center text-sm font-semibold text-white px-5 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg transition-all duration-300 shadow-[0_4px_15px_rgba(79,172,254,0.4)]" onClick={() => setIsMenuOpen(false)}>
                                Signup
                            </Link>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-3">
                            <Link href='/login' className="text-center text-sm font-semibold text-foreground px-5 py-3 rounded-lg transition-all duration-300 border border-white/10 hover:bg-white/10" onClick={handleLogout}>
                                Logout
                            </Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    )
}

export default Navbar