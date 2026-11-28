import { Navigate, Outlet } from 'react-router';
import { selectIsAuthenticated } from '../redux/authSlice';
import { useAppSelector } from '../redux/hooks';
import { RoutePath } from '../types/Enums/RoutePath';

const ProtectedRoute = () => {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  return isAuthenticated ? <Outlet /> : <Navigate to={RoutePath.Login} replace />;
};

export default ProtectedRoute;