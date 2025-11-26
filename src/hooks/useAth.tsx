// useAuthApi.ts
import { useState } from "react";

interface AuthResponse {
  token: string;
}

export default function useAuthApi() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (username: string, password: string): Promise<string | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        throw new Error("Invalid username or password");
      }

      const data: AuthResponse = await response.json();
      localStorage.setItem("identityToken", data.token); // store JWT
      return data.token;
    } catch (err: any) {
      setError(err.message || "Login failed");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("identityToken");
  };

  return { login, logout, loading, error };
}
