import { NavLink } from "react-router";
import { usePermissions } from "../auth/usePermissions"
import { useAuth0 } from "@auth0/auth0-react";

const links = [
  { to: '/', label: 'Home' },
  { to: '/iems', label: 'IEMs' },
  { to: '/headphones', label: 'Headphones' },
  { to: '/players', label: 'Players' },
  { to: '/market', label: 'Used Market' },
  { to: '/messages', label: 'Messages' },
  { to: '/trades', label: 'Trades' },
  { to: '/profile/me', label: 'Profile' },
];

export default function NavBar() {
  const{isAuthenticated, isLoading, user,error, loginWithRedirect, logout}=useAuth0();
  const permissions= usePermissions();
  const isAdmin= permissions.some(p=> p.startsWith('admin:'));
  const visibleLinks= isAdmin?[...links,{to: '/admin', label:'Admin'}]:links;
  
  return (
    <nav className="flex gap-4 border-b p-4">
      {visibleLinks.map(link => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.to === '/'}
          className={({ isActive }) => isActive ? 'font-bold' : 'text-gray-600'}
          >
          {link.label}
        </NavLink>
      ))}

      <div className="ml-auto">
        {error && <span className="text-red-600 mr-3">{error.message}</span>}
        {isLoading ? null : isAuthenticated ? (
          <>
            <span className="mr-3">{user.name}</span>
            <button onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
              Log out
            </button>
          </>
        ) : (
          <button onClick={() => loginWithRedirect()}>Log in</button>
        )}
      </div>
    </nav>
  );
}