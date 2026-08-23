import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useSettings } from "../../hooks/useSettings";
import { useTranslation } from "../../hooks/useTranslation";
import { FiMenu, FiX } from "react-icons/fi";

function Navbar() {
  const { settings, logout } = useSettings();
  const { t } = useTranslation();
  const user = settings.user;
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkBase =
    "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200";
  const linkInactive =
    "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5";
  const linkActive = "bg-sky-500/10 text-sky-400";

  const navItems = [
    { to: "/", label: t("nav.home") },
    { to: "/chat", label: t("nav.chat") },
    { to: "/voice", label: t("nav.voice") },
    { to: "/settings", label: t("nav.settings") },
  ];

  return (
    <nav className="sticky top-3 sm:top-4 z-50 mx-auto max-w-5xl px-3 sm:px-4">
      <div className="glass-strong rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between relative">
        {/* Brand / Logo — clickable on mobile to toggle the menu */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="text-left lg:pointer-events-none"
          aria-label="Toggle navigation menu"
        >
          <h2 className="text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
            {t("app.name")}
          </h2>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `${linkBase} ${isActive ? linkActive : linkInactive}`
              }
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Desktop User Profile */}
        {user && (
          <div className="hidden lg:flex items-center gap-2">
            <div className="text-right">
              <span className="text-xs font-medium text-[var(--text-secondary)] block leading-tight">
                {user.name}
              </span>
              {user.email && (
                <span className="text-[10px] text-[var(--text-secondary)] opacity-80 block leading-tight">
                  {user.email}
                </span>
              )}
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
        )}

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="lg:hidden p-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5 transition-colors"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <FiX className="w-5 h-5" />
          ) : (
            <FiMenu className="w-5 h-5" />
          )}
        </button>

        {/* Mobile Dropdown — clean horizontal row underneath the brand */}
        {mobileOpen && (
          <div className="absolute top-full left-4 right-4 sm:left-0 sm:right-0 mt-2 glass-strong rounded-2xl p-3 md:hidden shadow-xl border border-[var(--border)] z-50 animate-fade-in">
            {/* Nav items in a centered horizontal flex that wraps gracefully */}
            <div className="flex flex-wrap justify-center gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? "bg-sky-500/10 text-sky-400"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5"
                    }`
                  }
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            {/* User summary inside the dropdown if logged in */}
            {user && (
              <div className="mt-2 pt-2 border-t border-[var(--border)] flex items-center justify-center gap-3 px-4 py-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium">{user.name}</p>
                  {user.email && (
                    <p className="text-xs text-[var(--text-secondary)]">
                      {user.email}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;