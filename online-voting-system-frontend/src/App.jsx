import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Layout/Navbar';
import Home from './pages/Home';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboard from './components/Admin/Dashboard'; // Changed from AdminDashboardPage
import VoterDashboardPage from './pages/VoterDashboardPage';
import VotingPanel from './components/Voter/VotingPanel';
import CandidatesManagement from './components/Admin/CandidatesManagement';
import Results from './components/Admin/Results';
import ResultsDisplay from './components/Voter/ResultsDisplay';

// Protected Route Component
const ProtectedRoute = ({ children, requiredRole }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" />;
  }
  
  return children;
};

// Sidebar Component
const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const adminLinks = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: 'dashboard' },
    { name: 'Candidates', href: '/admin/candidates', icon: 'users' },
    { name: 'Results', href: '/admin/results', icon: 'chart' },
  ];

  const voterLinks = [
    { name: 'Voting Panel', href: '/voter/dashboard', icon: 'vote' },
    { name: 'Live Results', href: '/voter/results', icon: 'chart' },
  ];

  const links = user?.role === 'admin' ? adminLinks : voterLinks;

  const icons = {
    dashboard: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    users: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5 0c-.967-1.14-2.227-1.904-3.637-2.166a9.042 9.042 0 00-4.367.754 9.042 9.042 0 00-4.368-.754c-1.41.262-2.67 1.026-3.637 2.165" />
      </svg>
    ),
    chart: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    vote: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  };

  return (
    <div className="h-screen w-64 bg-white border-r border-gray-200 flex flex-col fixed">
      <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
        <div className="flex items-center flex-shrink-0 px-4">
          <div className="h-8 w-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">VS</span>
          </div>
          <span className="ml-2 text-xl font-bold text-gray-900">VoteSys</span>
        </div>
        <nav className="mt-8 flex-1 px-4 space-y-1">
          {links.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.name}
                to={link.href}
                className={`${
                  isActive
                    ? 'bg-primary-50 text-primary-700 border-primary-500'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900 border-transparent'
                } group flex items-center px-3 py-2 text-sm font-medium rounded-md border-l-4 transition duration-150 ease-in-out`}
              >
                <div className={`mr-3 ${
                  isActive ? 'text-primary-500' : 'text-gray-400 group-hover:text-gray-500'
                }`}>
                  {icons[link.icon]}
                </div>
                {link.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
        <div className="flex items-center w-full">
          <div className="ml-3 flex-1">
            <p className="text-sm font-medium text-gray-700 truncate">{user?.email}</p>
            <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Layout wrapper for pages with sidebar
const DashboardLayout = ({ children, showSidebar = true }) => {
  const { user } = useAuth();
  
  if (showSidebar) {
    return (
      <div className="flex">
        {user && <Sidebar />}
        <div className={`flex-1 ${user ? 'md:ml-64' : ''}`}>
          <Navbar />
          <main className="min-h-screen p-6">
            {children}
          </main>
        </div>
      </div>
    );
  }
  
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {children}
      </main>
    </>
  );
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={
        <DashboardLayout showSidebar={false}>
          <Home />
        </DashboardLayout>
      } />
      <Route path="/login" element={
        <DashboardLayout showSidebar={false}>
          <LoginPage />
        </DashboardLayout>
      } />
      <Route path="/register" element={
        <DashboardLayout showSidebar={false}>
          <RegisterPage />
        </DashboardLayout>
      } />
      
      {/* Admin Routes */}
      <Route path="/admin/dashboard" element={
        <ProtectedRoute requiredRole="admin">
          <DashboardLayout showSidebar={true}>
            <AdminDashboard />
          </DashboardLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/admin/candidates" element={
        <ProtectedRoute requiredRole="admin">
          <DashboardLayout showSidebar={true}>
            <CandidatesManagement />
          </DashboardLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/admin/results" element={
        <ProtectedRoute requiredRole="admin">
          <DashboardLayout showSidebar={true}>
            <Results />
          </DashboardLayout>
        </ProtectedRoute>
      } />
      
      {/* Voter Routes */}
      <Route path="/voter/dashboard" element={
        <ProtectedRoute requiredRole="voter">
          <DashboardLayout showSidebar={true}>
            <VotingPanel />
          </DashboardLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/voter/results" element={
        <ProtectedRoute requiredRole="voter">
          <DashboardLayout showSidebar={true}>
            <ResultsDisplay />
          </DashboardLayout>
        </ProtectedRoute>
      } />
      
      {/* Fallback Route */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              style: {
                background: '#10B981',
              },
            },
            error: {
              duration: 4000,
              style: {
                background: '#EF4444',
              },
            },
          }}
        />
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;