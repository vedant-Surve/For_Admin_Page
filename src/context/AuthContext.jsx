import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  // 1. Consistency Fix: Use "civicUser" everywhere
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("civicUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // 2. Initialize system accounts
  const initializeUsers = () => {
    if (!localStorage.getItem("usersInitialized")) {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const defaultUsers = [
        { email: "admin@123.gmail.com", password: "1234", role: "Admin" },
        { email: "Goverment@123.gmail.com", password: "12345", role: "Government Authority" }
      ];

      defaultUsers.forEach(defUser => {
        if (!users.some(u => u.email === defUser.email)) users.push(defUser);
      });

      localStorage.setItem("users", JSON.stringify(users));
      localStorage.setItem("usersInitialized", "true");
    }
  };

  initializeUsers();

  // 3. The Correct Login Function
  // We accept the whole userData object from your Login.jsx
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("civicUser", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("civicUser");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);