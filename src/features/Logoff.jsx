import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';

function Logoff() {
  const { logout } = useAuth();
  const [isLoggingOff, setIsLoggingOff] = useState(false);

  async function handleLogoff() {
    setIsLoggingOff(true);

    try {
      const result = await logout();

      if (!result.success) {
        alert(result.error);
      }
    } finally {
      setIsLoggingOff(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogoff}
      disabled={isLoggingOff}
    >
      {isLoggingOff ? 'Logging out...' : 'Log Off'}
    </button>
  );
}

export default Logoff;