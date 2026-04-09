import { createContext, useContext, useState } from "react";
import api from "../api/axios";

// ─── Crear el contexto ────────────────────────────────────────────
const AuthContext = createContext();

// ─── Provider ────────────────────────────────────────────────────
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // Inicializar desde localStorage para persistir la sesión
    try {
        const token = localStorage.getItem("token");
        const userData = localStorage.getItem("user");

        if(!token || !userData || userData === "undefined")return null;

        return JSON.parse(userData)
    } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
    }
    
  });

  const isAuthenticated = !!user;

  // LOGIN
  const login = async (email, password) => {
    try {
      const res = await api.post("/api/login", { email, password });
      console.log("Respuesta del login: ", res.data)

      const { token, user: userData } = res.data;

      // Guardar en localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userData));

      setUser(userData);
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err.response?.data?.error || "Credenciales inválidas",
      };
    }
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  // Validar si el usuario tiene el rol requerido 
  const hasRole = (role) => user?.role === role;

  // Validar si el suario tiene alguno de los roles
  const hasAnyRole = (roles) => roles.includes(user?.role);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, hasRole, hasAnyRole }}>
      {children}
    </AuthContext.Provider>
  );
};

// ─── Hook para consumir el contexto ──────────────────────────────
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
};