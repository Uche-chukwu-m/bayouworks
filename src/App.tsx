import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import CareerPathways from './pages/CareerPathways';
import ChildcareSupport from './pages/ChildcareSupport';
import CareerPathfinding from './pages/CareerPathfinding';
import Onboarding from './pages/Onboarding';
import ReportConcern from './pages/ReportConcern';
import { BroadbandAccess } from './pages/BroadbandAccess';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="app">
          <Header />
          <main id="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route
                path="/career-pathways"
                element={
                  <ProtectedRoute>
                    <CareerPathways />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/childcare"
                element={
                  <ProtectedRoute>
                    <ChildcareSupport />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/pathfinder"
                element={
                  <ProtectedRoute>
                    <CareerPathfinding />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/report-concern"
                element={
                  <ProtectedRoute>
                    <ReportConcern />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/broadband-access"
                element={
                  <ProtectedRoute>
                    <BroadbandAccess />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;