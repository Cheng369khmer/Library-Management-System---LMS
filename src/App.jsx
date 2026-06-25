import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

// Import Pages
import Home from './pages/Home';
import Login from './pages/Login';

// កែប្រែទីតាំង Import ថ្មីនៅទីនេះ ⬇️
import MemberDashboard from './pages/member/MemberDashboard'; 
import AdminDashboard from './pages/admin/AdminDashboard';    

// មុខងារការពារ Route តាមសិទ្ធិ
const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (user.role !== allowedRole) return <div>Unauthorized Access</div>;

  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        {/* Admin Routes */}
        <Route 
          path="/admin/*" 
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />

        {/* Member Routes */}
        <Route 
          path="/member/*" 
          element={
            <ProtectedRoute allowedRole="member">
              <MemberDashboard />
            </ProtectedRoute>
          } 
        />

        {/* Default Redirect សម្រាប់អ្នកវាយ URL ខុស */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;