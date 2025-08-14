
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import RequireAuth from './pages/RequireAuth';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={
          localStorage.getItem('isAuth') === 'true' ? 
          <Navigate to="/admin" replace /> : 
          <Login />
        } />
        <Route path="/register" element={
          localStorage.getItem('isAuth') === 'true' ? 
          <Navigate to="/admin" replace /> : 
          <Register />
        } />
        <Route path="/admin" element={
          <RequireAuth>
            <AdminDashboard />
          </RequireAuth>
        } />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
