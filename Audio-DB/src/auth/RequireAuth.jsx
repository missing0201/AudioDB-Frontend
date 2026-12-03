import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { useAuth0 } from '@auth0/auth0-react';

export default function RequireAuth() {
  const { isLoading, isAuthenticated, loginWithRedirect } = useAuth0();
  const location = useLocation();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      loginWithRedirect({ appState: { returnTo: location.pathname + location.search } });
    }
  }, [isLoading, isAuthenticated, loginWithRedirect, location]);

  if (isLoading || !isAuthenticated) return <p>Loading…</p>;
  return <Outlet />;
}