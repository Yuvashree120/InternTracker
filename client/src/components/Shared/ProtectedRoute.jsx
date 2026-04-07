import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// Wraps any page that requires the user to be logged in.
// If not logged in, redirects to /login automatically.
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
