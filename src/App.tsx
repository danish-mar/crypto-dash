import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Dashboard from "./components/layout/Dashboard";
import { AuthView } from "./components/views/AuthView";
import { useState, useEffect } from "react";
import axios from "axios";

const queryClient = new QueryClient();

// Axios interceptor for JWT
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle 401s
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

function App() {
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    setInitialized(true);
  }, []);

  const handleAuthSuccess = (newToken: string) => {
    setToken(newToken);
  };

  if (!initialized) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[#0A0A0B] text-emerald-500 font-mono">
        INITIALIZING...
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      {!token ? (
        <AuthView onAuthSuccess={handleAuthSuccess} />
      ) : (
        <Dashboard />
      )}
    </QueryClientProvider>
  );
}

export default App;