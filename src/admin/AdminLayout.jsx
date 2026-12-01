import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useAdminAuth } from "../context/AdminAuthContext";
import { usePageMeta } from "../utils/usePageMeta";
import "../styles/admin.css";

export default function AdminLayout({ children }) {
  const { isAdminAuthenticated, loading } = useAdminAuth();
  const navigate = useNavigate();

  usePageMeta({
    title: "Admin Portal | Editiv Agency",
    noIndex: true,
  });

  useEffect(() => {
    if (!loading && !isAdminAuthenticated) {
      navigate("/admin/login", { replace: true });
    }
  }, [loading, isAdminAuthenticated, navigate]);

  if (loading) {
    return (
      <div className="cp-loading-screen">
        <span className="cp-loading-spinner" />
      </div>
    );
  }

  if (!isAdminAuthenticated) return null;

  return (
    <div className="admin-container">
      <Sidebar />
      <div className="admin-content">
        {children}
      </div>
    </div>
  );
}
