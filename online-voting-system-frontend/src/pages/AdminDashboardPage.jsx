import Sidebar from '../components/Layout/Sidebar';
import AdminDashboard from '../components/Admin/Dashboard';
import Footer from '../components/Layout/Footer';

const AdminDashboardPage = () => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="md:ml-64 flex-1">
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1 p-6">
            <AdminDashboard />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
};

// Add Navbar component if not already imported
const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="text-xl font-bold text-gray-900">Admin Dashboard</div>
          </div>
          <div className="flex items-center">
            <button
              onClick={handleLogout}
              className="ml-4 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default AdminDashboardPage;