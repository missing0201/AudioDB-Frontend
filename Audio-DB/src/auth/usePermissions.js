import { useEffect, useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';

export function usePermissions() {
  const { isAuthenticated, getAccessTokenSilently } = useAuth0();
  const [permissions, setPermissions] = useState([]);

  useEffect(() => {
    if (!isAuthenticated) return; 
    getAccessTokenSilently().then(t => {
      const payload = JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      setPermissions(payload.permissions ?? []);
    });
  }, [isAuthenticated, getAccessTokenSilently]);
  return isAuthenticated ? permissions : [];
}