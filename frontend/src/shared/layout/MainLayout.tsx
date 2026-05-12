import { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../features/users/context/AuthContext';
import { UserMenu } from './components/UserMenu';
import { SearchBar } from './components/SearchBar';
import { MobileMenu } from './components/MobileMenu';
import { guestLinks, navLinkClass, navLinks } from './components/NavLinks';
import { Footer } from './components/Footer';

export function MainLayout() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSignOut = async () => {
    navigate('/sign-in', { replace: true });
    await signOut();
  };


  const links = user ? navLinks[user.role] : guestLinks;
  const showSearch = user?.role === 'VIEWER' || !user;
  const logoTo = user?.role === 'ADMIN' ? '/movies' : user?.role === 'CASHIER' ? '/today' : '/home';

  return (
    <div className="min-h-dvh flex flex-col bg-surface">
      <header className="bg-surface-container-lowest border-b border-outline-variant cinematic-shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-14 flex items-center">
          <div className="flex-1 flex items-center">
            <NavLink to={logoTo} className="font-serif text-headline-md font-semibold shrink-0">
              <span className="text-primary">Cinema</span>
              <span className="text-on-surface">Hub</span>
            </NavLink>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={navLinkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex-1 hidden md:flex items-center justify-end gap-3">
            {showSearch && <SearchBar />}
            {!loading && (
              user ? (
                <UserMenu
                  username={user.username}
                  initials={`${user.firstName[0]}${user.lastName[0]}`}
                  onSignOut={handleSignOut}
                />
              ) : (
                <>
                  <Link to="/sign-in" className="text-label-bold font-bold uppercase tracking-wider text-on-surface-variant hover:text-on-surface transition-colors px-3 py-2">
                    Sign In
                  </Link>
                  <Link to="/sign-up" className="bg-primary-container text-on-primary text-label-bold font-bold uppercase tracking-wider px-4 py-2 rounded hover:bg-primary transition-colors">
                    Sign Up
                  </Link>
                </>
              )
            )}
          </div>

          <div className="flex-1 md:hidden" />
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 shrink-0 cursor-pointer"
            aria-label="Toggle menu"
          >
            <span className={`block h-0.5 w-5 bg-on-surface transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 w-5 bg-on-surface transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-5 bg-on-surface transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        {menuOpen && (
          <MobileMenu
            user={user}
            onClose={() => setMenuOpen(false)}
            onSignOut={handleSignOut}
          />
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
