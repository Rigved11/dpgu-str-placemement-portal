import { useEffect, useState, useCallback } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/ThemeProvider";
import Landing from "@/pages/Landing";
import StudentDashboard from "@/pages/StudentDashboard";
import AdminDashboard from "@/pages/AdminDashboard";
import Profile from "@/pages/Profile";
import { AuthContext } from "@/context/AuthContext";
import { configureDemoApi } from "@/lib/demoApi";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL?.replace(/\/$/, "");
const EXHIBITION_MODE = process.env.REACT_APP_EXHIBITION_MODE !== "false" && (process.env.REACT_APP_EXHIBITION_MODE === "true" || !BACKEND_URL);
const API = EXHIBITION_MODE ? "/demo-api" : `${BACKEND_URL}/api`;

if (EXHIBITION_MODE) {
  configureDemoApi(API);
}

axios.defaults.withCredentials = true;

function AuthCallback() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash;
    const match = hash.match(/session_id=([^&]+)/);
    if (!match) {
      navigate("/", { replace: true });
      return;
    }
    const session_id = match[1];
    (async () => {
      try {
        const { data } = await axios.post(`${API}/auth/session`, { session_id });
        // Clear hash
        window.history.replaceState(null, "", window.location.pathname);
        const role = data.user.role;
        if (role === "admin") navigate("/admin", { replace: true, state: { user: data.user } });
        else navigate("/dashboard", { replace: true, state: { user: data.user } });
      } catch (e) {
        console.error("Auth callback failed", e);
        navigate("/", { replace: true });
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 rounded-full border-2 border-[#CAA952] border-t-transparent animate-spin" />
        <p className="mt-4 text-sm text-muted-foreground tracking-[0.2em] uppercase">Signing you in</p>
      </div>
    </div>
  );
}

function ProtectedRoute({ user, loading, children, role }) {
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="h-10 w-10 rounded-full border-2 border-[#CAA952] border-t-transparent animate-spin" />
      </div>
    );
  }
  if (!user) return <Navigate to="/" replace />;
  if (role && user.role !== role) {
    return <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} replace />;
  }
  return children;
}

function AppShell() {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    // Skip /me when callback hash present - AuthCallback handles it
    if (window.location.hash?.includes("session_id=")) {
      setLoading(false);
      return;
    }
    try {
      const { data } = await axios.get(`${API}/auth/me`);
      setUser(data);
    } catch (e) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const loginAs = useCallback(async (role = "student") => {
    const { data } = await axios.post(`${API}/auth/demo`, { role });
    setUser(data.user);
    setLoading(false);
    return data.user;
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // Sync user when navigation passes user via state
  useEffect(() => {
    if (location.state?.user) {
      setUser(location.state.user);
      setLoading(false);
    }
  }, [location.state]);

  // If hash session_id, render AuthCallback synchronously to avoid race
  if (location.hash?.includes("session_id=")) {
    return <AuthCallback />;
  }

  const ctx = { user, setUser, loading, refresh: checkAuth, API, demoMode: EXHIBITION_MODE, loginAs };

  return (
    <AuthContext.Provider value={ctx}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute user={user} loading={loading} role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute user={user} loading={loading} role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute user={user} loading={loading}>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthContext.Provider>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="dpgu-theme">
      <BrowserRouter>
        <AppShell />
        <Toaster />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
