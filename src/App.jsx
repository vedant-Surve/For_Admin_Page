import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Signup from './assets/pages/Signup';
import Login from './assets/pages/Login';
import ProtectedRoute from './assets/Components/ProtectedRoute';
import CivicLensLanding from './assets/Components/CivicLensLanding';
import AuthorityDashboard from './assets/Components/AuthorityDashboard';
import UserDashboard from './assets/pages/UserDashboard';


// Admin Imports
import AdminDashboard from './assets/pages/AdminDashboard';

import './App.css';


function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<CivicLensLanding />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          <Route path="/user" element={
            <ProtectedRoute allowedRole="Normal User">
              <UserDashboard />
            </ProtectedRoute>
          } />

          <Route path="/authority" element={
            <ProtectedRoute allowedRole="Government Authority">
              <AuthorityDashboard />
            </ProtectedRoute>
          } />

          {/* Admin Route */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRole="Admin">
              <AdminDashboard />
            </ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;