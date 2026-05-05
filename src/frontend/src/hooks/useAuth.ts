import { useCallback } from "react";
import { useVaultStore } from "../store";

const VAULT_PASSWORD = "rpstogoathai";
const SESSION_KEY = "vault_auth";

function hashPassword(password: string): string {
  // Simple deterministic hash for session validation
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return hash.toString(16);
}

const VALID_HASH = hashPassword(VAULT_PASSWORD);

export function useAuth() {
  const { isAuthenticated, login, logout } = useVaultStore();

  const checkSession = useCallback((): boolean => {
    const stored = sessionStorage.getItem(SESSION_KEY);
    return stored === VALID_HASH;
  }, []);

  const signIn = useCallback(
    async (password: string): Promise<{ success: boolean; error?: string }> => {
      if (password === VAULT_PASSWORD) {
        sessionStorage.setItem(SESSION_KEY, hashPassword(password));
        login();
        return { success: true };
      }
      return { success: false, error: "Access denied. Invalid vault key." };
    },
    [login],
  );

  const signOut = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    logout();
  }, [logout]);

  // Restore auth from session on hook mount
  const isSessionValid = checkSession();

  return {
    isAuthenticated: isAuthenticated || isSessionValid,
    signIn,
    signOut,
    checkSession,
  };
}
