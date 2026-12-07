import { createContext, useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // App start hote hi check karo ki user pehle se logged in hai ya nahi
  useEffect(() => {
    const checkAuth = async () => {
      const savedUser = localStorage.getItem("user");
      if (savedUser) {
        try {
          const parsedUser = JSON.parse(savedUser);
          // Backend se verify karo ki credentials sahi hain
          const response = await axiosClient.get("/auth/me", {
            headers: {
              Authorization: `Basic ${btoa(`${parsedUser.username}:${parsedUser.password}`)}`,
            },
          });
          setUser({ ...parsedUser, role: response.data.role });
        } catch (error) {
          localStorage.removeItem("user");
          setUser(null);
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const login = async (username, password) => {
    try {
      const response = await axiosClient.get("/auth/me", {
        headers: {
          Authorization: `Basic ${btoa(`${username}:${password}`)}`,
        },
      });

      const userData = {
        username,
        password,
        role: response.data.role,
      };

      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
      return { success: true, role: userData.role };
    } catch (error) {
      return { success: false, message: "Invalid credentials" };
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
