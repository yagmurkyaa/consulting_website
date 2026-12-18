import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/hizmetler', label: 'Hizmetler' },
  { to: '/vakalar', label: 'Vakalar' },
  { to: '/ekibimiz', label: 'Ekibimiz' },
  { to: '/yayinlar', label: 'Yayınlar' },
  { to: '/hakkimizda', label: 'Hakkımızda' },
] as const;

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6 md:h-[76px] lg:px-8">
        {/* Zone 1: Single-line serif wordmark */}
        <Link
          to="/"
          className="shrink-0 whitespace-nowrap font-display text-2xl font-bold tracking-[0.04em] text-ink transition-opacity duration-150 hover:opacity-80"
        >
          MERİDYEN
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Ana navigasyon"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-pine-700 after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[2px] after:bg-pine-700'
                    : 'text-ink-muted hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/iletisim"
            className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-pine-700 px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-pine-800 md:inline-flex"
          >
            <span>Görüşme Planla</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-ink transition-colors duration-150 hover:border-pine-700 hover:text-pine-700 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobil navigasyon"
          className="border-t border-line bg-surface px-6 pb-6 pt-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-line">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `py-3 text-base font-medium transition-colors ${
                  isActive ? 'text-pine-700' : 'text-ink hover:text-pine-700'
                }`
              }
            >
              Ana Sayfa
            </NavLink>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `py-3 text-base font-medium transition-colors ${
                    isActive ? 'text-pine-700' : 'text-ink hover:text-pine-700'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <Link
            to="/iletisim"
            className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-pine-700 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-pine-800"
          >
            <span>Görüşme Planla</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}
