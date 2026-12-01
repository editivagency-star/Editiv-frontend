import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { ClientAuthProvider } from "./context/ClientAuthContext";
import { AdminAuthProvider } from "./context/AdminAuthContext";

import Home from "./pages/Home";

const PortfolioFolder = lazy(() => import("./pages/PortfolioFolder"));
const NotFound = lazy(() => import("./pages/NotFound"));

const AdminLayout = lazy(() => import("./admin/AdminLayout"));
const AdminLogin = lazy(() => import("./admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./admin/AdminDashboard"));
const AddPortfolio = lazy(() => import("./admin/AddPortfolio"));
const ManageFolders = lazy(() => import("./admin/ManageFolder"));
const FolderItems = lazy(() => import("./admin/FolderItems"));
const ManageBookings = lazy(() => import("./admin/ManageBookings"));
const ManageClients = lazy(() => import("./admin/ManageClients"));
const ManageProjects = lazy(() => import("./admin/ManageProjects"));
const ManageInvoices = lazy(() => import("./admin/ManageInvoices"));

const ClientLogin = lazy(() => import("./client/ClientLogin"));
const ClientLayout = lazy(() => import("./client/ClientLayout"));
const ClientDashboard = lazy(() => import("./client/ClientDashboard"));
const ClientProject = lazy(() => import("./client/ClientProject"));

function RouteLoader() {
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#000", color: "#43da15" }}>
      Loading…
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AdminAuthProvider>
        <ClientAuthProvider>
          <BrowserRouter>
            <Suspense fallback={<RouteLoader />}>
              <Routes>
                {/* Public */}
                <Route path="/" element={<Home />} />

                {/* Admin */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
                <Route path="/admin/add-portfolio" element={<AdminLayout><AddPortfolio /></AdminLayout>} />
                <Route path="/admin/folders" element={<AdminLayout><ManageFolders /></AdminLayout>} />
                <Route path="/admin/folder/:id" element={<AdminLayout><FolderItems /></AdminLayout>} />
                <Route path="/admin/bookings" element={<AdminLayout><ManageBookings /></AdminLayout>} />
                <Route path="/admin/clients" element={<AdminLayout><ManageClients /></AdminLayout>} />
                <Route path="/admin/projects" element={<AdminLayout><ManageProjects /></AdminLayout>} />
                <Route path="/admin/invoices" element={<AdminLayout><ManageInvoices /></AdminLayout>} />

                {/* Portfolio */}
                <Route path="/portfolio/:id" element={<PortfolioFolder />} />

                {/* Client Portal */}
                <Route path="/client/login" element={<ClientLogin />} />
                <Route path="/client/dashboard" element={<ClientLayout><ClientDashboard /></ClientLayout>} />
                <Route path="/client/project/:id" element={<ClientLayout><ClientProject /></ClientLayout>} />

                {/* 404 */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </ClientAuthProvider>
      </AdminAuthProvider>
    </ThemeProvider>
  );
}

export default App;
