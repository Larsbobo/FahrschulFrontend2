// src/context/AuthContext.tsx
import {
  createContext,
  useState,
  useContext,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { jwtDecode } from "jwt-decode";
import { type UserEntity } from "../types/entityTypes";

interface JwtPayload {
  sub: string;      // username or email
  exp: number;      // expiration time (unix seconds)
  roles?: string[]; // optional roles claim
}

interface AuthContextType {
  identityToken: string | null;
  user: UserEntity | null;
  authorized: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  authFetch: (url: string, options?: RequestInit) => Promise<Response>;
}

const AuthContext = createContext<AuthContextType>({
  identityToken: null,
  user: null,
  authorized: false,
  isLoading: true,
  login: async () => {
    console.warn("login() called before AuthContext initialized");
  },
  logout: () => {
    console.warn("logout() called before AuthContext initialized");
  },
  authFetch: async () => {
    throw new Error("authFetch() called before AuthContext initialized");
  },
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [identityToken, setIdentityToken] = useState<string | null>(
    localStorage.getItem("identityToken")
  );
  const [user, setUser] = useState<UserEntity | null>(null);
  const [authorized, setAuthorized] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Decode and validate token
  const processToken = useCallback((token: string | null) => {
    if (!token) {
      setUser(null);
      setAuthorized(false);
      setIsLoading(false);
      return;
    }

    try {
      const decoded = jwtDecode<JwtPayload>(token);

      if (decoded.exp * 1000 < Date.now()) {
        // expired
        console.warn("JWT expired, logging out");
        localStorage.removeItem("identityToken");
        setIdentityToken(null);
        setUser(null);
        setAuthorized(false);
      } else {
        setAuthorized(true);
      }
    } catch (e) {
      console.error("Invalid JWT:", e);
      setIdentityToken(null);
      setUser(null);
      setAuthorized(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Authenticated fetch wrapper
  const authFetch = useCallback(
    async (url: string, options: RequestInit = {}) => {
      if (!identityToken) {
        throw new Error("No token available for request");
      }

      const headers = new Headers(options.headers || {});
      headers.set("Authorization", `Bearer ${identityToken}`);

      return fetch(url, { ...options, headers });
    },
    [identityToken]
  );

  // Fetch current user from backend
  const fetchCurrentUser = useCallback(async () => {
    if (!identityToken) return;

    try {
      const response = await authFetch("http://localhost:8080/api/users/me");
      if (!response.ok) {
        throw new Error("Failed to fetch current user");
      }
      const data: UserEntity = await response.json();
      setUser(data);
    } catch (e) {
      console.error("Error fetching current user:", e);
      setUser(null);
      setAuthorized(false);
    }
  }, [identityToken, authFetch]);

  // Login
  const login = useCallback(
    async (username: string, password: string) => {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        throw new Error("Login failed");
      }

      const data = await response.json(); // { token: "..." }
      localStorage.setItem("identityToken", data.token);
      setIdentityToken(data.token);
      processToken(data.token);

      await fetchCurrentUser(); // ✅ fetch full user details
    },
    [processToken, fetchCurrentUser]
  );

  // Logout
  const logout = useCallback(() => {
    localStorage.removeItem("identityToken");
    setIdentityToken(null);
    setUser(null);
    setAuthorized(false);
  }, []);

  // Run once on mount
  useEffect(() => {
    processToken(identityToken);

    if (identityToken) {
      fetchCurrentUser(); // ✅ reload user from backend
    }
  }, [identityToken, processToken, fetchCurrentUser]);

  return (
    <AuthContext.Provider
      value={{
        identityToken,
        user,
        authorized,
        isLoading,
        login,
        logout,
        authFetch,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
