"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { TokenStores } from '@/infrastructure/auth/TokenStores';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface UserContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (userData: User) => void;
  logout: () => void;
  checkAuthStatus: () => void;
  updateUser: (userData: Partial<User>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
}

export function UserProvider({ children }: UserProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!user && !!TokenStores.accessToken.get();

  const login = (userData: User) => {
    setUser(userData);
    // El token ya se almacena en el servicio de login
  };

  const logout = () => {
    setUser(null);
    TokenStores.accessToken.clear();
    // Limpiar datos del usuario del localStorage
    if (typeof window !== "undefined") {
      localStorage.removeItem("user_data");
    }
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      
      // Update localStorage to keep it in sync
      if (typeof window !== "undefined") {
        localStorage.setItem("user_data", JSON.stringify(updatedUser));
      }
    }
  };

  const checkAuthStatus = () => {
    setIsLoading(true);
    try {
      const token = TokenStores.accessToken.get();
       
      if (token) {
        // Aquí podrías hacer una llamada a la API para obtener los datos del usuario
        // Por ahora, asumimos que si hay token, el usuario está autenticado
        // En una implementación real, deberías obtener los datos del usuario desde la API
        const userData = localStorage.getItem('user_data');
         
        if (userData) {
          const parsedUser = JSON.parse(userData);
          console.log('Setting user:', parsedUser);
          setUser(parsedUser);
        }  
      } else {
         setUser(null);
      }
    } catch (error) {
       setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const value: UserContextType = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    checkAuthStatus,
    updateUser,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
