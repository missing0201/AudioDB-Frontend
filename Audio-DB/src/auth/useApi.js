import { useCallback } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { apiFetch } from '../api/client';

export function useApi() {
  const { isAuthenticated, getAccessTokenSilently } = useAuth0();
  return useCallback(async (path, options = {}) => {
    const token = isAuthenticated ? await getAccessTokenSilently() : undefined;
    return apiFetch(path, { ...options, token });
  }, [isAuthenticated, getAccessTokenSilently]);
}