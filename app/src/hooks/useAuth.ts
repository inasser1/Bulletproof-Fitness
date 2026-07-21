import { useState } from "react";

/**
 * Placeholder auth state so navigation can be built and tested before the
 * real auth flow (FastAPI + JWT) exists. Replace with real session state
 * (e.g. a token read from secure storage + an AuthContext) once the Login
 * screen and backend auth routes are wired up.
 */
export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  return {
    isAuthenticated,
    signIn: () => setIsAuthenticated(true),
    signOut: () => setIsAuthenticated(false),
  };
}
