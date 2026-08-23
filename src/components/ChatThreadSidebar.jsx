import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  MessageSquare,
  Settings,
  Trash2,
  X,
  ChevronRight,
  Sparkles,
  PanelLeftClose,
} from "lucide-react";
import { useTranslation } from "../hooks/useTranslation";

const ChatThreadSidebar = ({
  conversations = [],
  activeId,
  onSwitch,
  onDelete,
  onNewChat,
  isOpen,
  onToggle,
  isCollapsed,
  onCollapse,
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [hoveredId, setHoveredId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (deletingId) return;
    setDeletingId(id);
    try {
      await onDelete(id);
    } catch (err) {
      console.error("Failed to delete conversation:", err);
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return t("sidebar.timeJustNow");
    if (diffMins < 60) return t("sidebar.timeMinutesAgo", { count: diffMins });
    if (diffHours < 24) return t("sidebar.timeHoursAgo", { count: diffHours });
    if (diffDays < 7) return t("sidebar.timeDaysAgo", { count: diffDays });
    return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  };

  const truncate = (title, max = 28) => {
    if (!title) return t("sidebar.untitledChat");
    return title.length > max ? `${title.slice(0, max).trim()}…` : title;
  };

  return (
    <>
      {/* Mobile overlay backdrop — z-[60] sits above navbar (z-50) so the drawer is truly modal */}
      <div
        className={`fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onToggle}
        aria-hidden="true"
      />

      <aside
        className={`fixed lg:static inset-y-0 left-0 
          w-72 max-w-[85vw] lg:max-w-none
          ${isCollapsed ? "lg:w-0 lg:opacity-0 lg:overflow-hidden lg:border-none" : "lg:w-72 lg:opacity-100"} 
          glass-strong border-r border-[var(--border)] 
          transform transition-all duration-300 ease-out 
          flex flex-col
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          /* z-[70] ensures the drawer panel floats above the navbar and overlay */
          z-[70] lg:z-auto
        `}
        aria-label={t("sidebar.ariaLabel")}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 sm:py-3 border-b border-[var(--border)]">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-indigo-500 shadow-lg shadow-sky-500/20">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
              {t("app.name")}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={onNewChat}
              className="group flex h-8 w-8 items-center justify-center rounded-md transition-colors hover:bg-white/5"
              title={t("sidebar.newChat")}
            >
              <Plus className="h-4 w-4 text-[var(--text-secondary)] transition-colors group-hover:text-[var(--text-primary)]" />
            </button>

            {/* Desktop collapse button */}
            {onCollapse && (
              <button
                onClick={onCollapse}
                className="hidden lg:flex h-8 w-8 items-center justify-center rounded-md transition-colors hover:bg-white/5"
                title="Collapse sidebar"
              >
                <PanelLeftClose className="h-4 w-4 text-[var(--text-secondary)]" />
              </button>
            )}

            <button
              onClick={onToggle}
              className="flex h-8 w-8 items-center justify-center rounded-md transition-colors hover:bg-white/5 lg:hidden"
              aria-label={t("sidebar.closeSidebar")}
            >
              <X className="h-4 w-4 text-[var(--text-secondary)]" />
            </button>
          </div>
        </div>

        {/* Conversation List */}
        <nav className="flex-1 overflow-y-auto touch-pan-y py-2 px-2 space-y-0.5">
          {conversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
              <MessageSquare className="h-10 w-10 text-[var(--text-secondary)] opacity-40 mb-3" />
              <p className="text-sm text-[var(--text-secondary)]">{t("sidebar.emptyState")}</p>
              <button
                onClick={onNewChat}
                className="mt-4 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors"
              >
                {t("sidebar.startFirstChat")}
              </button>
            </div>
          ) : (
            conversations.map((conv) => {
              const isActive = conv.id === activeId;
              const isHovered = conv.id === hoveredId;
              const isDeleting = conv.id === deletingId;

              return (
                <div
                  key={conv.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    onSwitch(conv.id);
                    onToggle();
                  }}
                  onMouseEnter={() => setHoveredId(conv.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSwitch(conv.id);
                      onToggle();
                    }
                  }}
                  className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[var(--surface)] shadow-sm ring-1 ring-[var(--border)]"
                      : "hover:bg-white/5"
                  } ${isDeleting ? "opacity-50 pointer-events-none" : ""}`}
                >
                  {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-0.5 rounded-r-full bg-sky-400" />
                  )}

                  <MessageSquare
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive
                        ? "text-sky-400"
                        : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                    }`}
                  />

                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-sm font-medium truncate transition-colors ${
                        isActive
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {truncate(conv.title)}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] opacity-70 mt-0.5">
                      {formatDate(conv.updatedAt)}
                    </p>
                  </div>

                  <div
                    className={`flex items-center transition-opacity duration-200 ${
                      isActive || isHovered ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <button
                      onClick={(e) => handleDelete(e, conv.id)}
                      className="flex h-7 w-7 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-red-500/10 hover:text-red-400 transition-colors"
                      title={t("sidebar.deleteChat")}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                    <ChevronRight
                      className={`h-3.5 w-3.5 ml-0.5 text-[var(--text-secondary)] opacity-50 ${
                        isActive ? "block" : "hidden"
                      }`}
                    />
                  </div>
                </div>
              );
            })
          )}
        </nav>

        {/* Footer */}
        <div className="border-t border-[var(--border)] p-3">
          <button
            onClick={() => {
              navigate("/settings");
              onToggle();
            }}
            className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/5"
          >
            <Settings className="h-4 w-4 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors" />
            <span className="text-sm font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
              {t("sidebar.settings")}
            </span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default ChatThreadSidebar;