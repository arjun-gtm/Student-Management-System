import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { StudentProvider } from './context/StudentContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import CreateStudent from './pages/CreateStudent';
import EditStudent from './pages/EditStudent';
import Login from './pages/Login';
import Register from './pages/Register';
import './index.css';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <StudentProvider>
        <Router>
          <div className="App">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/" element={
                <ProtectedRoute>
                  <>
                    <Navbar />
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <Dashboard />
                    </div>
                  </>
                </ProtectedRoute>
              } />
              <Route path="/students" element={
                <ProtectedRoute>
                  <>
                    <Navbar />
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <Students />
                    </div>
                  </>
                </ProtectedRoute>
              } />
              <Route path="/students/create" element={
                <ProtectedRoute>
                  <>
                    <Navbar />
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <CreateStudent />
                    </div>
                  </>
                </ProtectedRoute>
              } />
              <Route path="/students/edit/:id" element={
                <ProtectedRoute>
                  <>
                    <Navbar />
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <EditStudent />
                    </div>
                  </>
                </ProtectedRoute>
              } />
            </Routes>
          </div>
        </Router>
      </StudentProvider>
    </AuthProvider>
  );
}

export default App;
