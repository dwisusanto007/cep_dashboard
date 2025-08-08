import { Navigate } from 'react-router-dom';

export default function RequireAuth({ children }) {
  const isAuth = localStorage.getItem('isAuth') === 'true';
  
  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
