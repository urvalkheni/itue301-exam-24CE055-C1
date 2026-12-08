import { createContext, useCallback, useContext, useState } from 'react';

const AuthContext = createContext(null);
const STORAGE_KEY = 'swiftparcel_auth';

function readStoredAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { customer: null, token: null };
  } catch {
    return { customer: null, token: null };
  }
}

export function AuthProvider({ children }) {
  const initial = readStoredAuth();
  const [customer, setCustomer] = useState(initial.customer);
  const [token, setToken] = useState(initial.token);

  const role = customer?.role || null;

  function login(customerData, jwtToken) {
    setCustomer(customerData);
    setToken(jwtToken);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ customer: customerData, token: jwtToken })
    );
  }

  const logout = useCallback(() => {
    setCustomer(null);
    setToken(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ customer, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
