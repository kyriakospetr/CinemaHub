import { NavLink, Link } from 'react-router-dom';
import { SearchBar } from './SearchBar';
import { guestLinks, mobileNavLinkClass, navLinks } from './NavLinks';
import type { UserRole } from '../../types/common';

type NavItem = { label: string; to: string };

interface MobileMenuProps {
  user: { username: string; firstName: string; lastName: string; role: UserRole } | null;
  onClose: () => void;
  onSignOut: () => void;
}

export function MobileMenu({ user, onClose, onSignOut }: MobileMenuProps) {
  const links: NavItem[] = user ? navLinks[user.role] : guestLinks;
  const showSearch = user?.role === 'VIEWER' || !user;

  return (
    <div className="md:hidden bg-surface-container-lowest border-t border-outline-variant px-4 py-3 flex flex-col gap-1">
      {showSearch && <SearchBar mobile />}

      {links.map((link) => (
        <NavLink key={link.to} to={link.to} onClick={onClose} className={mobileNavLinkClass}>
          {link.label}
        </NavLink>
      ))}

      <div className="border-t border-outline-variant mt-2 pt-3">
        {user ? (
          <>
            <div className="flex items-center gap-3 px-3 mb-3">
              <span className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-on-primary text-label-bold font-bold uppercase shrink-0">
                {user.firstName[0]}{user.lastName[0]}
              </span>
              <div>
                <p className="text-label-sm text-on-surface-variant">Signed in as</p>
                <p className="text-body-sm font-bold text-on-surface">{user.username}</p>
              </div>
            </div>
            <button
              onClick={() => { onClose(); onSignOut(); }}
              className="w-full bg-primary-container text-on-primary text-label-bold font-bold uppercase tracking-wider px-4 py-3 rounded hover:bg-primary transition-colors cursor-pointer"
            >
              Sign Out
            </button>
          </>
        ) : (
          <div className="flex gap-2">
            <Link to="/sign-in" onClick={onClose} className="flex-1 text-center text-label-bold font-bold uppercase tracking-wider text-on-surface-variant border border-outline-variant px-4 py-3 rounded hover:bg-surface-container transition-colors">
              Sign In
            </Link>
            <Link to="/sign-up" onClick={onClose} className="flex-1 text-center bg-primary-container text-on-primary text-label-bold font-bold uppercase tracking-wider px-4 py-3 rounded hover:bg-primary transition-colors">
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}