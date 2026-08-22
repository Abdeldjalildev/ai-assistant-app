import { NavLink } from "react-router-dom";
import { useSettings } from "../../hooks/useSettings";
import { useTranslation } from "../../hooks/useTranslation";

function Navbar() {
  const { settings, logout } = useSettings();
  const { t } = useTranslation();
  const user = settings.user;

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
    <nav className="sticky top-4 z-50 mx-auto max-w-5xl px-4">
      <div className="glass-strong rounded-2xl px-6 py-3 flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
          {t("app.name")}
        </h2>

        <div className="flex items-center gap-1">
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

        {user && (
          <div className="hidden sm:flex items-center gap-2">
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
      </div>
    </nav>
  );
}

export default Navbar;