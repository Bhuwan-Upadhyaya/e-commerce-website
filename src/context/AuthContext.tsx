'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';

interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
  name: string;
  isEmailVerified?: boolean;
  resetToken?: string;
  resetTokenExpiry?: number;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  registerAdmin: (email: string, password: string, name: string) => Promise<void>;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isOwner: boolean;
  requestPasswordReset: (email: string) => Promise<void>;
  resetPassword: (token: string, newPassword: string) => Promise<void>;
  verifyEmail: (token: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Owner's email address (replace with your email)
const OWNER_EMAIL = 'bxu9187@mavs.uta.edu';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Check for stored user session in cookie
    const userCookie = Cookies.get('user');
    if (userCookie) {
      try {
        const userData = JSON.parse(userCookie);
        setUser(userData);
      } catch (error) {
        console.error('Error parsing user cookie:', error);
        Cookies.remove('user');
      }
    }
  }, []);

  const setUserCookie = (userData: User | null) => {
    if (userData) {
      Cookies.set('user', JSON.stringify(userData), { 
        expires: 7, // Cookie expires in 7 days
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict'
      });
    } else {
      Cookies.remove('user');
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find((u: any) => u.email === email && u.password === password);

      if (user) {
        const { password, ...userWithoutPassword } = user;
        setUser(userWithoutPassword);
        setUserCookie(userWithoutPassword);
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      throw new Error('Invalid credentials');
    }
  };

  const registerAdmin = async (email: string, password: string, name: string) => {
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      if (users.some((u: any) => u.email === email)) {
        throw new Error('Email already registered');
      }

      // Only allow owner registration
      if (email !== OWNER_EMAIL) {
        throw new Error('Only the owner can register admin accounts');
      }

      // Create new admin user with email verification
      const newUser = {
        id: Date.now().toString(),
        email,
        password,
        name,
        role: 'admin' as const,
        isEmailVerified: false,
        resetToken: undefined,
        resetTokenExpiry: undefined
      };

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));

      // Log in the new admin
      const { password: _, ...userWithoutPassword } = newUser;
      setUser(userWithoutPassword);
      setUserCookie(userWithoutPassword);

      // In a real app, send verification email here
      console.log('Verification email would be sent to:', email);
    } catch (error) {
      throw error;
    }
  };

  const requestPasswordReset = async (email: string) => {
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = users.findIndex((u: any) => u.email === email);

      if (userIndex === -1) {
        throw new Error('User not found');
      }

      // Generate reset token (in a real app, this would be more secure)
      const resetToken = Math.random().toString(36).substring(2, 15);
      const resetTokenExpiry = Date.now() + 3600000; // 1 hour

      users[userIndex] = {
        ...users[userIndex],
        resetToken,
        resetTokenExpiry
      };

      localStorage.setItem('users', JSON.stringify(users));

      // Send reset email through API
      const response = await fetch('/api/reset-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, resetToken }),
      });

      if (!response.ok) {
        throw new Error('Failed to send reset email');
      }
    } catch (error) {
      throw error;
    }
  };

  const resetPassword = async (token: string, newPassword: string) => {
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = users.findIndex((u: any) => 
        u.resetToken === token && 
        u.resetTokenExpiry && 
        u.resetTokenExpiry > Date.now()
      );

      if (userIndex === -1) {
        throw new Error('Invalid or expired reset token');
      }

      users[userIndex] = {
        ...users[userIndex],
        password: newPassword,
        resetToken: undefined,
        resetTokenExpiry: undefined
      };

      localStorage.setItem('users', JSON.stringify(users));
    } catch (error) {
      throw error;
    }
  };

  const verifyEmail = async (token: string) => {
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = users.findIndex((u: any) => u.resetToken === token);

      if (userIndex === -1) {
        throw new Error('Invalid verification token');
      }

      users[userIndex] = {
        ...users[userIndex],
        isEmailVerified: true,
        resetToken: undefined,
        resetTokenExpiry: undefined
      };

      localStorage.setItem('users', JSON.stringify(users));
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setUserCookie(null);
    router.push('/');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        registerAdmin,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        isOwner: user?.email === OWNER_EMAIL,
        requestPasswordReset,
        resetPassword,
        verifyEmail,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
} 