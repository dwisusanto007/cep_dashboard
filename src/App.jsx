import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import RequireAuth from './pages/RequireAuth';
import UploadOrder from './pages/UploadOrder';
import UploadMock from './pages/mock/UploadMock';
import AssignMock from './pages/mock/AssignMock';
import MonitorMock from './pages/mock/MonitorMock';
import AdminHome from './pages/AdminHome';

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
        }>
          <Route index element={<AdminHome />} />
          <Route path="upload-order" element={<UploadOrder />} />
          <Route path="mock-upload" element={<UploadMock />} />
          <Route path="mock-assign" element={<AssignMock />} />
          <Route path="mock-monitor" element={<MonitorMock />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
