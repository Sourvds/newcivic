import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren
} from "react";
import { fetchMe, login as loginRequest, register as registerRequest } from "../services/auth";
import type { AuthUser } from "../types";

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  login: (payload: { email: string; password: string }) => Promise<void>;
  register: (payload: { name: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("localpulse_token");
    if (!token) {
      setLoading(false);
      return;
    }

    fetchMe()
      .then(setUser)
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const value: AuthContextValue = {
    user,
    loading,
    async login(payload) {
      const result = await loginRequest(payload);
      localStorage.setItem("localpulse_token", result.token);
      setUser(result.user);
    },
    async register(payload) {
      const result = await registerRequest(payload);
      localStorage.setItem("localpulse_token", result.token);
      setUser(result.user);
    },
    logout() {
      localStorage.removeItem("localpulse_token");
      setUser(null);
    }
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
