import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
export function AuthProvider({ children }) {
  const [email, setEmail] = useState(
    () => sessionStorage.getItem('email') || ''
  );
  
  const [token, setToken] = useState(
    () => sessionStorage.getItem('token') || ''
  );
  
    const login = async (userEmail, password) => {
      try {
        const response = await fetch('/api/users/logon', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
          body: JSON.stringify({
            email: userEmail,
            password,
          }),
        });
  
        const data = await response.json();
  
        if (
          response.status === 200 &&
          data.email &&
          data.csrfToken
        ) {
          setEmail(data.email);
          setToken(data.csrfToken);
          sessionStorage.setItem('email', data.email);
          sessionStorage.setItem('token', data.csrfToken);
  
          return { success: true };
        }
  
        return {
          success: false,
          error: `Authentication failed: ${data?.message}`,
        };
      } catch {
        return {
          success: false,
          error: 'Network error during login',
        };
      }
    };
  
    const logout = async () => {
      try {
        if (token) {
          const response = await fetch('/api/users/logoff', {
            method: 'POST',
            headers: {
              'X-CSRF-TOKEN': token,
            },
            credentials: 'include',
          });
  
          if (!response.ok) {
            throw new Error('Failed to log out');
          }
        }
  
        return { success: true };
      } catch (error) {
        return {
          success: false,
          error: error.message,
        };
      } finally {
        setEmail('');
        setToken('');
        sessionStorage.removeItem('email');
        sessionStorage.removeItem('token');
      }
    };
  
    const value = {
      email,
      token,
      isAuthenticated: !!token,
      login,
      logout,
    };
  
    return (
      <AuthContext.Provider value={value}>
        {children}
      </AuthContext.Provider>
    );
  }