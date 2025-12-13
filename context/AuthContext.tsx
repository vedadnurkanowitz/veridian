"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export interface User {
  id: string;
  name: string;
  email: string;
  joinedDate: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Load user from local storage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("veridian_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Failed to parse user data", e);
        localStorage.removeItem("veridian_user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    // Simulate API call
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        // Mock validation
        if (password.length < 6) {
          setIsLoading(false);
          reject(new Error("Password must be at least 6 characters"));
          return;
        }

        // Create mock user
        const mockUser: User = {
          id: "u_" + Math.random().toString(36).substr(2, 9),
          name: email.split("@")[0], // Default name from email if not provided
          email,
          joinedDate: new Date().toISOString(),
        };

        // For demo purposes, we accept any login if it looks like a registration
        // In a real app, this would validate against a DB.
        // If we want to simulate "auth", we can just say "Logged in as [email]"

        setUser(mockUser);
        localStorage.setItem("veridian_user", JSON.stringify(mockUser));
        setIsLoading(false);
        resolve();
      }, 1000);
    });
  };

  const register = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    return new Promise<void>((resolve, reject) => {
      setTimeout(() => {
        if (password.length < 6) {
          setIsLoading(false);
          reject(new Error("Password must be at least 6 characters"));
          return;
        }

        const newUser: User = {
          id: "u_" + Math.random().toString(36).substr(2, 9),
          name,
          email,
          joinedDate: new Date().toISOString(),
        };

        setUser(newUser);
        localStorage.setItem("veridian_user", JSON.stringify(newUser));
        setIsLoading(false);
        resolve();
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("veridian_user");
    router.push("/login"); // Redirect to login after logout
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
