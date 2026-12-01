import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import API from "../config/api";

const AdminAuthContext = createContext();

export function AdminAuthProvider({ children }) {
  const [adminToken, setAdminToken] = useState(() => localStorage.getItem("adminToken") || null);
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMe = async () => {
      if (!adminToken) {
        setLoading(false);
        return;
      }
      try {
        const res = await axios.get(`${API}/admin/me`, {
          headers: { Authorization: `Bearer ${adminToken}` },
        });
        setAdminUser(res.data.admin || res.data);
      } catch {
        setAdminToken(null);
        setAdminUser(null);
        localStorage.removeItem("adminToken");
      } finally {
        setLoading(false);
      }
    };
    fetchMe();
  }, [adminToken]);

  const adminLogin = (token) => {
    localStorage.setItem("adminToken", token);
    setAdminToken(token);
  };

  const adminLogout = () => {
    localStorage.removeItem("adminToken");
    setAdminToken(null);
    setAdminUser(null);
  };

  const isAdminAuthenticated = !!adminToken && !!adminUser;

  return (
    <AdminAuthContext.Provider
      value={{ adminUser, adminToken, adminLogin, adminLogout, isAdminAuthenticated, loading }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAdminAuth() {
  return useContext(AdminAuthContext);
}
