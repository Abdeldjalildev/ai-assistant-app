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
        {/* Brand — static text, no click handler. Only the hamburger toggles the menu. */}
        <h2 className="text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
          {t("app.name")}
        </h2>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `${linkBase} ${isActive ? linkActive : linkInactive}`
              }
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

        {/* Mobile Menu Modal — full-screen overlay with dark backdrop */}
        {mobileOpen && (
          <div className="fixed inset-0 z-[55] lg:hidden">
            {/* Backdrop: blocks all clicks and visually obscures the chat content */}
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Menu card: positioned below the navbar bar, centered horizontally */}
            <div className="absolute left-4 right-4 top-20 glass-strong rounded-2xl p-5 shadow-2xl border border-[var(--border)] animate-fade-in">
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `px-4 py-3 rounded-xl text-base font-medium transition-all ${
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

              {user && (
                <div className="mt-3 pt-3 border-t border-[var(--border)] flex items-center gap-3 px-4 py-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-white font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{user.name}</p>
                    {user.email && (
                      <p className="text-xs text-[var(--text-secondary)] truncate">
                        {user.email}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;