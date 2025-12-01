import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  avatar?: string;
  loyaltyPoints: number;
  memberSince: string;
  preferences: {
    notifications: boolean;
    newsletter: boolean;
    language: string;
  };
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => Promise<boolean>;
  resetPassword: (email: string) => Promise<boolean>;
}

interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('authToken');
        const savedUser = localStorage.getItem('userData');

        if (token && savedUser) {
          const userData = JSON.parse(savedUser);
          setUser(userData);
        } else {
          // Initialize demo user if no users exist
          const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
          if (existingUsers.length === 0) {
            const demoUser = {
              id: 'demo-user',
              firstName: 'Demo',
              lastName: 'User',
              email: 'demo@emare.com',
              password: 'demo123',
              phone: '+251911123456',
              loyaltyPoints: 250,
              memberSince: new Date().toISOString(),
              preferences: {
                notifications: true,
                newsletter: true,
                language: 'en'
              }
            };
            existingUsers.push(demoUser);
            localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setIsLoading(true);

      // Simulate API call - replace with real API
      const mockUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const foundUser = mockUsers.find((u: any) => u.email === email && u.password === password);

      if (foundUser) {
        const userData: User = {
          id: foundUser.id,
          email: foundUser.email,
          firstName: foundUser.firstName,
          lastName: foundUser.lastName,
          phone: foundUser.phone,
          loyaltyPoints: foundUser.loyaltyPoints || 0,
          memberSince: foundUser.memberSince || new Date().toISOString(),
          preferences: foundUser.preferences || {
            notifications: true,
            newsletter: true,
            language: 'en'
          }
        };

        const token = `mock-token-${Date.now()}`;
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify(userData));
        setUser(userData);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    try {
      setIsLoading(true);

      // Check if user already exists
      const mockUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const existingUser = mockUsers.find((u: any) => u.email === userData.email);

      if (existingUser) {
        return false; // User already exists
      }

      // Create new user
      const newUser = {
        id: `user-${Date.now()}`,
        ...userData,
        loyaltyPoints: 100, // Welcome bonus
        memberSince: new Date().toISOString(),
        preferences: {
          notifications: true,
          newsletter: true,
          language: 'en'
        }
      };

      mockUsers.push(newUser);
      localStorage.setItem('registeredUsers', JSON.stringify(mockUsers));

      // Auto login after registration
      return await login(userData.email, userData.password);
    } catch (error) {
      console.error('Registration failed:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setUser(null);
  };

  const updateProfile = async (updates: Partial<User>): Promise<boolean> => {
    try {
      if (!user) return false;

      const updatedUser = { ...user, ...updates };
      localStorage.setItem('userData', JSON.stringify(updatedUser));
      setUser(updatedUser);

      // Update in registered users list
      const mockUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const userIndex = mockUsers.findIndex((u: any) => u.id === user.id);
      if (userIndex !== -1) {
        mockUsers[userIndex] = { ...mockUsers[userIndex], ...updates };
        localStorage.setItem('registeredUsers', JSON.stringify(mockUsers));
      }

      return true;
    } catch (error) {
      console.error('Profile update failed:', error);
      return false;
    }
  };

  const resetPassword = async (email: string): Promise<boolean> => {
    try {
      // Simulate password reset - in real app, this would send email
      const mockUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const user = mockUsers.find((u: any) => u.email === email);

      if (user) {
        // In real app, generate reset token and send email
        console.log(`Password reset link sent to ${email}`);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Password reset failed:', error);
      return false;
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    updateProfile,
    resetPassword
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};