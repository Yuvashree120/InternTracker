import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/Shared/ProtectedRoute';
import Navbar from './components/Shared/Navbar';
import LandingPage from './components/Landing/LandingPage';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Dashboard from './components/Dashboard/Dashboard';
import InternshipList from './components/Internships/InternshipList';
import ApplicationTracker from './components/Tracker/ApplicationTracker';
import ResumeUpload from './components/Resume/ResumeUpload';
import Profile from './components/Profile/Profile';
import NotificationDetail from './components/Shared/NotificationDetail';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/internships" element={<ProtectedRoute><InternshipList /></ProtectedRoute>} />
          <Route path="/tracker" element={<ProtectedRoute><ApplicationTracker /></ProtectedRoute>} />
          <Route path="/resumes" element={<ProtectedRoute><ResumeUpload /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/notifications/:id" element={<ProtectedRoute><NotificationDetail /></ProtectedRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
