import { useState } from "react";
import { useDependencies } from "../../../shared/dependencies/useDependencies";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {
  const { auth } = useDependencies();
  const [user, setUser] = useState(() => auth.restoreSession());

  async function authenticate(action, payload) {
    const session = await action(payload);
    setUser(session.user);
  }

  function login(credentials) {
    return authenticate(auth.login, credentials);
  }

  function register(userData) {
    return authenticate(auth.register, userData);
  }

  function logout() {
    auth.logout();
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout, signedIn: Boolean(user) }}
    >
      {children}
    </AuthContext.Provider>
  );
}
