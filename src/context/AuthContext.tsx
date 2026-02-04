import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    zip: string;
    coordinates: { lat: number; lng: number };
  };
  certifications: string[];
  interests: string[];
  provider: 'email' | 'google';
  avatar?: string;
  onboarded: boolean;
  createdAt: Date;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  completeOnboarding: (onboardingData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('bayouworks_user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('bayouworks_user');
      }
    }
  }, []);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('bayouworks_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('bayouworks_user');
    }
  }, [user]);

  const login = async (email: string, _password: string): Promise<void> => {
    // Mock login - accept any email/password
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser: User = {
          id: `user_${Date.now()}`,
          email,
          name: extractNameFromEmail(email),
          provider: 'email',
          certifications: [],
          interests: [],
          onboarded: false,
          createdAt: new Date(),
        };
        setUser(newUser);
        resolve();
      }, 500); // Simulate network delay
    });
  };

  const loginWithGoogle = async (): Promise<void> => {
    // Mock Google OAuth - auto-fill with demo data
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser: User = {
          id: `user_google_${Date.now()}`,
          email: 'demo.user@gmail.com',
          name: 'Marie Thibodeaux',
          provider: 'google',
          avatar: 'https://i.pravatar.cc/150?img=47',
          certifications: [],
          interests: [],
          onboarded: false,
          createdAt: new Date(),
        };
        setUser(newUser);
        resolve();
      }, 800); // Simulate OAuth flow delay
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('bayouworks_user');
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  const completeOnboarding = (onboardingData: Partial<User>) => {
    if (user) {
      setUser({
        ...user,
        ...onboardingData,
        onboarded: true,
      });
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    hasCompletedOnboarding: user?.onboarded || false,
    login,
    loginWithGoogle,
    logout,
    updateProfile,
    completeOnboarding,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Helper function to extract name from email
const extractNameFromEmail = (email: string): string => {
  const username = email.split('@')[0];
  const name = username
    .split(/[._-]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
  return name;
};