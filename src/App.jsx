import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import GlobalNightSky from './components/GlobalNightSky';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DiscoveryHub from './components/DiscoveryHub';
import ObjectDictionarySection from './components/ObjectDictionarySection';
import Features from './components/Features';
import SyllabusRoadmap from './components/SyllabusRoadmap';
import CTA from './components/CTA';
import Footer from './components/Footer';
import PricingPlans from './components/PricingPlans';
import EnquiryForm from './components/EnquiryForm';
import SuccessPage from './components/SuccessPage';
import PrivacyPolicy from './components/PrivacyPolicy';
import Terms from './components/Terms';
import HelpCenter from './components/HelpCenter';
import Contact from './components/Contact';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import StudentDashboard from './components/dashboard/StudentDashboard';
import ModulePlayer from './components/dashboard/ModulePlayer';
import SyllabusBook from './components/dashboard/SyllabusBook';
import Badges from './components/dashboard/Badges';
import ProgressReport from './components/dashboard/ProgressReport';
import InteractiveSessions from './components/dashboard/InteractiveSessions';
import StoryWorld from './components/dashboard/StoryWorld';
import Profile from './components/profile/Profile';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminUsers from './components/admin/AdminUsers';
import AdminSettings from './components/admin/AdminSettings';
import SmartSheets from './components/SmartSheets';
import AdventurePathPage from './pages/AdventurePathPage';
import MaintenancePage from './components/MaintenancePage';
import OfflineGame from './components/OfflineGame';
import TugOfWar from './games/TugOfWar';
import useReveal from './hooks/useReveal';
import FloatingBackgroundShapes from './components/FloatingBackgroundShapes';
import axios from 'axios';

// Disable browser's automatic scroll restoration on SPAs
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

const ProtectedRoute = ({ children, role }) => {
  const { user, loading, mustChangePassword } = useAuth();
  if (loading) return null; // Or a loading spinner
  
  if (!user) return <Navigate to="/login" />;

  // Enforce password change before accessing any other protected page
  if (mustChangePassword && window.location.pathname !== '/profile') {
    return <Navigate to="/profile" />;
  }

  if (role && user.role !== role) {
    return <Navigate to={user.role === 'admin' ? "/admin" : "/dashboard"} />;
  }
  return children;
};

const ScrollToTop = () => {
    const { pathname } = useLocation();
    React.useLayoutEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
};

function AppContent() {
  const { pathname } = useLocation();
  const { user, loading: authLoading, mustChangePassword } = useAuth();
  const { isSidebarMode } = useTheme();
  const [isOffline, setIsOffline] = React.useState(!navigator.onLine);
  const [maintenance, setMaintenance] = React.useState('off');
  const [appLoading, setAppLoading] = React.useState(true);

  useReveal([pathname]);

  React.useEffect(() => {
    const handleOffline = () => setIsOffline(true);
    const handleOnline = () => setIsOffline(false);

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    const checkMaintenance = async () => {
        try {
            const response = await axios.get('/api/settings');
            setMaintenance(response.data.settings.maintenance_mode || 'off');
        } catch (err) {
            console.error('Maintenance check failed');
        } finally {
            setAppLoading(false);
        }
    };

    checkMaintenance();

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  if (authLoading || appLoading) return null;

  // Show Offline Game if no internet
  if (isOffline) return <OfflineGame />;

  // Show Maintenance Page if active AND user is not admin
  if (maintenance === 'on' && user?.role !== 'admin' && pathname !== '/login') {
    return <MaintenancePage />;
  }

  return (
    <div className="min-h-screen bg-background text-on-surface font-body selection:bg-primary/30 overflow-x-hidden perspective-1000 relative">
      <GlobalNightSky />
      <div className="hidden">
        <FloatingBackgroundShapes />
      </div>
      <Navbar />
      <main className={`${isSidebarMode ? 'lg:pl-[320px] pt-20 lg:pt-24 min-h-screen' : 'pt-24'} preserve-3d relative z-10 three-bg`}>
        <Routes>
          <Route path="/" element={
            !user ? (
              <>
                <Hero />
                <DiscoveryHub />
                <ObjectDictionarySection />
                <Features />
                <SyllabusRoadmap />
                <CTA />
              </>
            ) : (
              <Navigate to={mustChangePassword ? "/profile" : (user.role === 'admin' ? "/admin" : "/dashboard")} replace />
            )
          } />
          <Route path="/pricing" element={<PricingPlans />} />
          <Route path="/enquiry" element={<EnquiryForm mode="enquiry" />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/smart-sheets" element={<SmartSheets />} />
          <Route path="/adventure-path" element={<AdventurePathPage />} />
          
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

          {/* Protected Student Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><StudentDashboard /></ProtectedRoute>} />
          <Route path="/syllabus" element={<ProtectedRoute><SyllabusBook /></ProtectedRoute>} />
          <Route path="/interactive" element={<ProtectedRoute><InteractiveSessions /></ProtectedRoute>} />
          <Route path="/story-world" element={<ProtectedRoute><StoryWorld /></ProtectedRoute>} />
          <Route path="/badges" element={<ProtectedRoute><Badges /></ProtectedRoute>} />
          <Route path="/progress" element={<ProtectedRoute><ProgressReport /></ProtectedRoute>} />
          <Route path="/learn/:moduleId" element={<ProtectedRoute><ModulePlayer /></ProtectedRoute>} />
          <Route path="/games/tug-of-war" element={<ProtectedRoute><TugOfWar /></ProtectedRoute>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>}>
             <Route index element={<AdminDashboard />} />
             <Route path="users" element={<AdminUsers />} />
             <Route path="settings" element={<AdminSettings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <AuthProvider>
          <Router>
            <ScrollToTop />
            <AppContent />
          </Router>
        </AuthProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;
