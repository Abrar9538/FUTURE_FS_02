import React, { useState } from 'react';
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { Toaster } from '@/components/ui/sonner';

// Pages
import Login from '@/pages/Login';
import Dashboard from '@/pages/Dashboard';
import Leads from '@/pages/Leads';
import LeadDetail from '@/pages/LeadDetail';
import Analytics from '@/pages/Analytics';
import Layout from '@/components/Layout';

export type Page = 'dashboard' | 'leads' | 'lead-detail' | 'analytics';

interface RouterContextType {
  currentPage: Page;
  navigate: (page: Page, params?: Record<string, string>) => void;
  params: Record<string, string>;
}

export const RouterContext = React.createContext<RouterContextType>({
  currentPage: 'dashboard',
  navigate: () => {},
  params: {}
});

export const useRouter = () => React.useContext(RouterContext);

const Router: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [params, setParams] = useState<Record<string, string>>({});

  const navigate = (page: Page, newParams?: Record<string, string>) => {
    setCurrentPage(page);
    if (newParams) {
      setParams(newParams);
    } else {
      setParams({});
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'leads':
        return <Leads />;
      case 'lead-detail':
        return <LeadDetail leadId={params.id} />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <RouterContext.Provider value={{ currentPage, navigate, params }}>
      <Layout>{renderPage()}</Layout>
    </RouterContext.Provider>
  );
};

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return <Login />;
  }
  
  return <>{children}</>;
};

function App() {
  return (
    <AuthProvider>
      <ProtectedRoute>
        <Router />
      </ProtectedRoute>
      <Toaster position="top-right" />
    </AuthProvider>
  );
}

export default App;
