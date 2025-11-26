/**
 * Entry point for the React app.
 * Mounts the AuthProvider, sets up routing (Login + App + Students), and supports HMR.
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider, useAuth } from "./components/Auth/AuthContext";
import LoginPage from "./pages/Login";
import App from "./App";
import { Layout } from "./layout";
import StudentPage from "./pages/Students/Students";
import PreisePage from "./pages/Preise";
import TeacherPage from "./pages/Teachers/teacher-columns";

// --- Protected and Login route wrappers ---
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { authorized, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-500 to-purple-600">
        <div className="bg-white px-8 py-6 rounded-xl shadow-xl text-center text-gray-700 text-lg font-medium">
          Loading...
        </div>
      </div>
    );
  }

  return authorized ? <>{children}</> : <Navigate to="/login" replace />;
};

const LoginRoute = ({ children }: { children: React.ReactNode }) => {
  const { authorized, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-500 to-purple-600">
        <div className="bg-white px-8 py-6 rounded-xl shadow-xl text-center text-gray-700 text-lg font-medium">
          Loading...
        </div>
      </div>
    );
  }

  return authorized ? <Navigate to="/" replace /> : <>{children}</>;
};

// --- Main Entry ---
function Frontend() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Login Route (no layout) */}
          <Route
            path="/login"
            element={
              <LoginRoute>
                <LoginPage />
              </LoginRoute>
            }
          />

          {/* Protected Routes (with layout) */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout>
                  <App />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/students"
            element={
              <ProtectedRoute>
                <Layout>
                  <StudentPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/preise"
            element={
              <ProtectedRoute>
                <Layout>
                  <PreisePage />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/teachers"
            element={
              <ProtectedRoute>
                <Layout>
                  <TeacherPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Redirect all unknown routes to / */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

// --- Render / Hot Module Reloading ---
const elem = document.getElementById("root")!;
const app = (
  <StrictMode>
    <Frontend />
  </StrictMode>
);

if (import.meta.hot) {
  const root = (import.meta.hot.data.root ??= createRoot(elem));
  root.render(app);
} else {
  createRoot(elem).render(app);
}
