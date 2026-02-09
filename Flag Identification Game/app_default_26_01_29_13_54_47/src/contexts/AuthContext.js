import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// LocalStorage keys
const USER_KEY = 'auth_user';
const USERS_STORE = 'flag_app_users';

export const AuthContext = createContext();

// Helper to read users from localStorage
function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORE);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// Helper to write users to localStorage
function writeUsers(users) {
  localStorage.setItem(USERS_STORE, JSON.stringify(users));
}

export function AuthProvider({ children }) {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(USER_KEY);
    }
  }, [currentUser]);

  // Register user: {name,email,password}
  function register({ name, email, password }) {
    const users = readUsers();
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email already registered' };
    }
    const newUser = { id: Date.now().toString(), name, email, password };
    users.push(newUser);
    writeUsers(users);
    // Auto-login after register
    setCurrentUser({ id: newUser.id, name: newUser.name, email: newUser.email });
    return { success: true, message: 'Registered and logged in' };
  }

  // Login user: {email,password}
  function login({ email, password }) {
    const users = readUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return { success: false, message: 'Invalid email or password' };
    }
    setCurrentUser({ id: user.id, name: user.name, email: user.email });
    return { success: true, message: 'Logged in' };
  }

  // Logout current user
  function logout() {
    setCurrentUser(null);
    navigate('/login', { replace: true });
  }

  return (
    <AuthContext.Provider value={{ currentUser, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
