import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { SidebarProvider } from "@/contexts/SidebarContext";
import { ColorProvider } from "@/contexts/ColorContext";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import InboxPage from "./pages/InboxPage";
import FunnelPage from "./pages/FunnelPage";
import FluxosPage from "./pages/FluxosPage";
import ContactsPage from "./pages/ContactsPage";
import ActivitiesPage from "./pages/ActivitiesPage";
import SettingsPage from "./pages/SettingsPage";
import AuthPage from "./pages/AuthPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AdminFinanceiroPage from "./pages/admin/AdminFinanceiroPage";
import AdminContaPage from "./pages/admin/AdminContaPage";
import AdminContaFinanceiroPage from "./pages/admin/AdminContaFinanceiroPage";
import AdminEmpresasPage from "./pages/admin/AdminEmpresasPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function FullScreenLoader() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
    </div>
  );
}

// Protected Route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <FullScreenLoader />;
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return <>{children}</>;
}

function ProtectedAdminRoute({ children }: { children: React.ReactNode }) {
  const { user, loading, isAdmin } = useAuth();

  if (loading) {
    return <FullScreenLoader />;
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

// App Routes component
function AppRoutes() {
  return (
    <Routes>
      <Route path="/auth" element={<AuthPage />} />
      <Route
        path="/admin"
        element={
          <ProtectedAdminRoute>
            <Navigate to="/admin/dashboard" replace />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedAdminRoute>
            <AdminDashboardPage />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/empresas"
        element={
          <ProtectedAdminRoute>
            <AdminEmpresasPage />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/financeiro"
        element={
          <ProtectedAdminRoute>
            <AdminFinanceiroPage />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/contas/:id"
        element={
          <ProtectedAdminRoute>
            <AdminContaPage />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/contas/:id/financeiro"
        element={
          <ProtectedAdminRoute>
            <AdminContaFinanceiroPage />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Index />
          </ProtectedRoute>
        }
      />
      <Route
        path="/inbox"
        element={
          <ProtectedRoute>
            <InboxPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/funil"
        element={
          <ProtectedRoute>
            <FunnelPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/fluxos"
        element={
          <ProtectedRoute>
            <FluxosPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/contatos"
        element={
          <ProtectedRoute>
            <ContactsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/atividades"
        element={
          <ProtectedRoute>
            <ActivitiesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/configuracoes"
        element={
          <ProtectedRoute>
            <SettingsPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <BrowserRouter>
        <AuthProvider>
          <ColorProvider>
            <SidebarProvider>
              <Toaster />
              <Sonner />
              <AppRoutes />
            </SidebarProvider>
          </ColorProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
