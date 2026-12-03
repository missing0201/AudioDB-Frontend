import { Auth0Provider } from '@auth0/auth0-react';
import { useNavigate } from 'react-router';

export default function AuthProvider({ children }) {
  const navigate = useNavigate();

  return (
    <Auth0Provider
        domain={import.meta.env.VITE_AUTH0_DOMAIN}
        clientId={import.meta.env.VITE_AUTH0_CLIENT_ID}
        authorizationParams={{
            redirect_uri: window.location.origin,
            audience: import.meta.env.VITE_AUTH0_AUDIENCE,
            scope: 'openid profile email offline_access',
        }}
        
        cacheLocation="localstorage"
        useRefreshTokens
        onRedirectCallback={(appState) => navigate(appState?.returnTo || '/', { replace: true })}
    >
      {children}
    </Auth0Provider>
  );
}