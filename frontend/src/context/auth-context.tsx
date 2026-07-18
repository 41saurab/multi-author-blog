import { createContext, useMemo, useState, type ReactNode } from "react";
import type { User } from "@/types";

export interface AuthState {
  loggedInUser: User | null;
}

export interface AuthContextValue {
  auth: AuthState;
  setAuth: (state: Partial<AuthState>) => void;
}

export const AuthContext = createContext<AuthContextValue>({
  auth: { loggedInUser: null },
  setAuth: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [auth, setAuthState] = useState<AuthState>({ loggedInUser: null });

  const setAuth = (state: Partial<AuthState>) => {
    setAuthState((prev) => ({ ...prev, ...state }));
  };

  const value = useMemo(() => ({ auth, setAuth }), [auth]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
