"use client"
export const isLoggedIn = () => {
    const token = localStorage.getItem('auth_token');
    console.log(token);
    return !!token;
}