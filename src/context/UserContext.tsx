import React, { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import authService from '../services/authService';

type UserRole = 'worker' | 'client' | null;

interface UserContextType {
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (authenticated: boolean) => void;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (enabled: boolean) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(false);

  // Load persisted values on mount
  useEffect(() => {
    const loadPersistedState = async () => {
      try {
        const [storedRole, storedIsAuth, storedNotifications] = await Promise.all([
          AsyncStorage.getItem('userRole'),
          AsyncStorage.getItem('isAuthenticated'),
          AsyncStorage.getItem('notificationEnabled'),
        ]);

        if (storedRole === 'worker' || storedRole === 'client') {
          setUserRole(storedRole);
        }

        if (storedIsAuth != null) {
          setIsAuthenticated(storedIsAuth === 'true');
        } else {
          // Fallback: infer from token
          const tokenExists = await authService.isAuthenticated();
          setIsAuthenticated(tokenExists);
          await AsyncStorage.setItem('isAuthenticated', tokenExists ? 'true' : 'false');
        }

        if (storedNotifications != null) {
          setNotificationsEnabled(storedNotifications === 'true');
        }
      } catch (error) {
        // Ignore persistence errors to avoid blocking UI
      }
    };
    loadPersistedState();
  }, []);

  // Wrapped setters to persist changes
  const persistUserRole = useCallback(async (role: UserRole) => {
    setUserRole(role);
    try {
      if (role) {
        await AsyncStorage.setItem('userRole', role);
      } else {
        await AsyncStorage.removeItem('userRole');
      }
    } catch {}
  }, []);

  const persistIsAuthenticated = useCallback(async (authenticated: boolean) => {
    setIsAuthenticated(authenticated);
    try {
      await AsyncStorage.setItem('isAuthenticated', authenticated ? 'true' : 'false');
    } catch {}
  }, []);

  const persistNotificationsEnabled = useCallback(async (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    try {
      await AsyncStorage.setItem('notificationEnabled', enabled ? 'true' : 'false');
    } catch {}
  }, []);

  const logout = async () => {
    try {
      await authService.logout();
    } catch {}
    setUserRole(null);
    setIsAuthenticated(false);
    try {
      await Promise.all([
        AsyncStorage.setItem('isAuthenticated', 'false'),
        AsyncStorage.removeItem('userRole'),
        AsyncStorage.removeItem('notificationEnabled'),
      ]);
    } catch {}
  };

  const value = {
    userRole,
    setUserRole: persistUserRole,
    isAuthenticated,
    setIsAuthenticated: persistIsAuthenticated,
    notificationsEnabled,
    setNotificationsEnabled: persistNotificationsEnabled,
    logout,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}; 